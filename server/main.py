"""Freez Store: сайт и API аккаунтов.

Запуск:  uvicorn server.main:app --reload
Сайт из папки public и API /api/auth/* работают на одном адресе.
"""
import hashlib
import hmac
import os
import re
import secrets
import sqlite3
import time
from contextlib import contextmanager
from pathlib import Path

from fastapi import Cookie, FastAPI, HTTPException, Request, Response
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
DB_PATH = Path(os.getenv("FREEZ_DB", ROOT / "server" / "data" / "freez.db"))
COOKIE = "freez_session"
SESSION_TTL = 30 * 24 * 3600
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]{2,}$")


@contextmanager
def db():
    con = sqlite3.connect(DB_PATH, timeout=10)
    try:
        con.execute("PRAGMA foreign_keys = ON")
        with con:
            yield con
    finally:
        con.close()


def init_db():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with db() as con:
        con.executescript("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL,
                created INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                expires INTEGER NOT NULL
            );
        """)


# ---------- Пароли и сессии ----------
def _scrypt(password: str, salt: bytes) -> bytes:
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    return f"{salt.hex()}${_scrypt(password, salt).hex()}"


def check_password(password: str, stored: str) -> bool:
    salt, digest = stored.split("$")
    return hmac.compare_digest(_scrypt(password, bytes.fromhex(salt)).hex(), digest)


# Для несуществующей почты считаем такой же хеш, чтобы по времени ответа нельзя было угадать аккаунты
DUMMY_HASH = hash_password(secrets.token_hex(16))


def token_hash(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def start_session(request: Request, response: Response, user_id: int):
    token = secrets.token_urlsafe(32)
    now = int(time.time())
    with db() as con:
        con.execute("DELETE FROM sessions WHERE expires < ?", (now,))
        con.execute("INSERT INTO sessions VALUES (?, ?, ?)", (token_hash(token), user_id, now + SESSION_TTL))
    response.set_cookie(COOKIE, token, max_age=SESSION_TTL, httponly=True, samesite="lax",
                        secure=request.url.scheme == "https")


# ---------- Защита от подбора (в памяти одного процесса) ----------
attempts: dict[str, list[float]] = {}


def throttle(key: str, limit: int, window: int = 900):
    now = time.time()
    recent = [t for t in attempts.get(key, []) if now - t < window]
    if len(recent) >= limit:
        raise HTTPException(429, "Слишком много попыток. Подождите 15 минут.")
    attempts[key] = recent + [now]


def client_ip(request: Request) -> str:
    return request.client.host if request.client else "?"


# ---------- API ----------
class Register(BaseModel):
    name: str = Field(max_length=60)
    email: str = Field(max_length=254)
    password: str = Field(max_length=128)


class Login(BaseModel):
    email: str = Field(max_length=254)
    password: str = Field(max_length=128)


init_db()
app = FastAPI(title="Freez Store", docs_url="/api/docs", redoc_url=None, openapi_url="/api/openapi.json")


@app.exception_handler(RequestValidationError)
async def bad_request(request: Request, exc: RequestValidationError):
    return JSONResponse({"detail": "Проверьте заполнение полей."}, status_code=422)


@app.post("/api/auth/register", status_code=201)
def register(data: Register, request: Request, response: Response):
    throttle(f"reg:{client_ip(request)}", 10)
    name, email = data.name.strip(), data.email.strip().lower()
    if len(name) < 2:
        raise HTTPException(422, "Напишите, как к вам обращаться.")
    if not EMAIL_RE.match(email):
        raise HTTPException(422, "Проверьте адрес почты.")
    if len(data.password) < 8:
        raise HTTPException(422, "Пароль: не меньше 8 символов.")
    try:
        with db() as con:
            user_id = con.execute("INSERT INTO users (name, email, password, created) VALUES (?, ?, ?, ?)",
                                  (name, email, hash_password(data.password), int(time.time()))).lastrowid
    except sqlite3.IntegrityError:
        raise HTTPException(409, "Аккаунт с такой почтой уже есть. Войдите.")
    start_session(request, response, user_id)
    return {"name": name, "email": email}


@app.post("/api/auth/login")
def login(data: Login, request: Request, response: Response):
    email = data.email.strip().lower()
    key = f"login:{client_ip(request)}:{email}"
    throttle(key, 5)
    throttle(f"login-ip:{client_ip(request)}", 30)
    with db() as con:
        row = con.execute("SELECT id, name, password FROM users WHERE email = ?", (email,)).fetchone()
    ok = check_password(data.password, row[2] if row else DUMMY_HASH)
    if not row or not ok:
        raise HTTPException(401, "Неверная почта или пароль.")
    attempts.pop(key, None)
    start_session(request, response, row[0])
    return {"name": row[1], "email": email}


@app.get("/api/auth/me")
def me(response: Response, freez_session: str | None = Cookie(None)):
    response.headers["Cache-Control"] = "no-store"
    if not freez_session:
        return {"user": None}
    with db() as con:
        row = con.execute("SELECT u.name, u.email FROM sessions s JOIN users u ON u.id = s.user_id "
                          "WHERE s.token = ? AND s.expires > ?",
                          (token_hash(freez_session), int(time.time()))).fetchone()
    return {"user": {"name": row[0], "email": row[1]} if row else None}


@app.post("/api/auth/logout", status_code=204)
def logout(response: Response, freez_session: str | None = Cookie(None)):
    if freez_session:
        with db() as con:
            con.execute("DELETE FROM sessions WHERE token = ?", (token_hash(freez_session),))
    response.delete_cookie(COOKIE)


# Статика подключается последней, чтобы не перехватывать /api
app.mount("/", StaticFiles(directory=ROOT / "public", html=True), name="site")
