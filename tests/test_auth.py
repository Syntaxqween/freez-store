"""python -m unittest discover tests  (нужен пакет httpx)"""
import os
import tempfile
import unittest

os.environ["FREEZ_DB"] = os.path.join(tempfile.mkdtemp(), "t.db")
from fastapi.testclient import TestClient

from server import main


class Auth(unittest.TestCase):
    def setUp(self):
        main.attempts.clear()
        self.c = TestClient(main.app)
        self.user = {"name": "Али", "email": "Ali@Mail.uz", "password": "secret123"}

    def test_flow(self):
        r = self.c.post("/api/auth/register", json=self.user)
        self.assertEqual(r.status_code, 201, r.text)
        self.assertIn("httponly", r.headers["set-cookie"].lower())
        self.assertEqual(self.c.get("/api/auth/me").json()["user"]["email"], "ali@mail.uz")
        token = self.c.cookies["freez_session"]
        self.assertEqual(self.c.post("/api/auth/logout").status_code, 204)
        self.c.cookies.set("freez_session", token)
        self.assertIsNone(self.c.get("/api/auth/me").json()["user"])
        self.c.cookies.clear()
        self.assertEqual(self.c.post("/api/auth/register", json=self.user).status_code, 409)
        self.assertEqual(self.c.post("/api/auth/login", json={**self.user, "password": "wrong"}).status_code, 401)
        self.assertEqual(self.c.post("/api/auth/login", json=self.user).status_code, 200)
        with main.db() as con:
            self.assertNotIn("secret123", con.execute("SELECT password FROM users").fetchone()[0])

    def test_validation_and_limit(self):
        for bad in ({"name": "A"}, {"email": "x"}, {"password": "123"}):
            self.assertEqual(self.c.post("/api/auth/register", json={**self.user, "email": "n@mail.uz", **bad}).status_code, 422)
        codes = [self.c.post("/api/auth/login", json={"email": "no@mail.uz", "password": "x"}).status_code for _ in range(6)]
        self.assertEqual(codes, [401] * 5 + [429])

    def test_site(self):
        self.assertIn("Freez Store", self.c.get("/").text)
        self.assertEqual(self.c.get("/nope").status_code, 404)
        self.assertNotEqual(self.c.get("/%2e%2e/server/main.py").status_code, 200)
