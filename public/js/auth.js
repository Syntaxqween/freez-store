/* Вход и регистрация: проверка полей и запросы к API на FastAPI (server/main.py). */
(() => {
  const Z = window.Zvonko, form = document.querySelector('#auth'), done = document.querySelector('#auth-note');
  const art = document.querySelector('[data-art]'), p = Z.byId(art.dataset.art);
  art.innerHTML = Z.art(p, p.colors[0].hex);

  const rules = {
    name: (v) => (v.trim().length > 1 ? '' : 'Напишите, как к вам обращаться'),
    email: (v) => (/^\S+@\S+\.\S{2,}$/.test(v.trim()) ? '' : 'Проверьте адрес: нужен вид name@mail.ru'),
    password: (v) => (!v ? 'Введите пароль' : form.repeat && v.length < 8 ? 'Нужно не меньше 8 символов' : ''),
    repeat: (v) => (v && v === form.password.value ? '' : 'Пароли не совпадают'),
  };
  const hints = {};
  const check = (i) => {
    const small = document.getElementById(i.getAttribute('aria-describedby')), err = rules[i.name](i.value);
    hints[i.name] ??= small.textContent;
    small.textContent = err || hints[i.name];
    small.classList.toggle('is-error', !!err);
    i.setAttribute('aria-invalid', !!err);
    return !err;
  };
  const inputs = [...form.querySelectorAll('input')];
  inputs.forEach((i) => {
    i.addEventListener('blur', () => { if (i.value) check(i); });
    i.addEventListener('input', () => { done.hidden = true; if (i.getAttribute('aria-invalid') === 'true') check(i); });
  });
  const say = (text) => { done.textContent = text; done.hidden = false; };
  const button = form.querySelector('[type=submit]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = inputs.filter((i) => !check(i));
    done.hidden = true;
    if (bad.length) { bad[0].focus(); return; }
    const body = Object.fromEntries(new FormData(form));
    delete body.repeat;
    button.disabled = true;
    try {
      const res = await fetch(form.repeat ? '/api/auth/register' : '/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) { say(data.detail || 'Не получилось. Попробуйте ещё раз.'); return; }
      location.href = 'index.html';
    } catch {
      say('Сервер не отвечает. Попробуйте позже.');
    } finally {
      button.disabled = false;
    }
  });
  form.addEventListener('click', (e) => {
    const b = e.target.closest('[data-peek]');
    if (!b) return;
    const i = b.previousElementSibling, show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    b.textContent = show ? 'Скрыть' : 'Показать';
  });
})();
