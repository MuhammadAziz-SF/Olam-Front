const { spawn } = require('node:child_process');
const { mkdtemp, rm } = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9237;
const base = 'http://127.0.0.1:5174';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const profile = await mkdtemp(path.join(os.tmpdir(), 'olam-admin-smoke-'));
  const browser = spawn(chrome, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore', windowsHide: true });
  let socket;
  try {
    let tab;
    for (let i = 0; i < 60; i++) {
      try {
        const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        tab = tabs.find((item) => item.type === 'page');
        if (tab) break;
      } catch { /* wait for Chrome */ }
      await sleep(250);
    }
    assert(tab, 'Chrome debugging page did not start');
    socket = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
    let nextId = 1;
    const pending = new Map();
    socket.addEventListener('message', (event) => {
      const result = JSON.parse(event.data);
      if (!result.id || !pending.has(result.id)) return;
      const { resolve, reject } = pending.get(result.id);
      pending.delete(result.id);
      result.error ? reject(new Error(result.error.message)) : resolve(result.result);
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async (expression) => {
      const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
      return result.result.value;
    };
    const navigate = async (url) => { await send('Page.navigate', { url }); await sleep(800); };
    const until = async (expression, label) => {
      for (let i = 0; i < 40; i++) {
        if (await evaluate(expression)) return;
        await sleep(250);
      }
      throw new Error(`Timed out waiting for ${label}`);
    };

    const loginResponse = await fetch('http://127.0.0.1:3000/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: process.env.OLAM_ADMIN_EMAIL, password: process.env.OLAM_ADMIN_PASSWORD }),
    });
    assert.equal(loginResponse.status, 201, 'Admin API login failed');
    const login = (await loginResponse.json()).data;
    await navigate(base);
    const authState = { state: { accessToken: login.access_token, refreshToken: login.refresh_token, user: login.user, isAuthenticated: true }, version: 0 };
    await evaluate(`localStorage.setItem('auth-storage', ${JSON.stringify(JSON.stringify(authState))})`);
    await navigate(`${base}/doctors`);
    await until(`document.body.innerText.includes('Добавить врача')`, 'doctors page');
    await evaluate(`Array.from(document.querySelectorAll('button')).find((button) => button.innerText.includes('Добавить врача')).click()`);
    await until(`document.body.innerText.includes('Сохранить') && document.body.innerText.includes('Образование')`, 'doctor form');
    assert.equal(await evaluate(`document.body.innerText.includes('Не удалось открыть экран')`), false);
    console.log('Admin doctors page and Add Doctor form rendered without error');
    await navigate(`${base}/settings`);
    await until(`document.body.innerText.includes('Контент сайта') && document.body.innerText.includes('Главная')`, 'content editor');
    assert.equal(await evaluate(`document.body.innerText.includes('Не удалось открыть экран')`), false);
    console.log('Admin content editor rendered without error');
    await navigate(`${base}/admins`);
    await until(`document.body.innerText.includes('Добавить администратора')`, 'admin users page');
    await evaluate(`Array.from(document.querySelectorAll('button')).find((button) => button.innerText.includes('Добавить администратора')).click()`);
    await until(`document.body.innerText.includes('Новый администратор')`, 'create admin dialog');
    assert.equal(await evaluate(`document.body.innerText.includes('Не удалось открыть экран')`), false);
    console.log('Admin users page and create dialog rendered without error');
    await navigate(`${base}/change-password`);
    await until(`document.body.innerText.includes('Текущий пароль')`, 'change password page');
    console.log('Change password page rendered without error');
  } finally {
    socket?.close();
    browser.kill();
    const resolved = path.resolve(profile);
    const tempRoot = path.resolve(os.tmpdir()) + path.sep;
    if (resolved.startsWith(tempRoot) && path.basename(resolved).startsWith('olam-admin-smoke-')) {
      await sleep(500);
      await rm(resolved, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
    }
  }
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
