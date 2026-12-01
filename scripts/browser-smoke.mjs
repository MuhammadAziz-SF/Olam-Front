// Requires the local API (3000), Vite (5173), and Chrome with
// --remote-debugging-port=9223 and a profile outside this repository.
// Run with Node 24+: node scripts/browser-smoke.mjs
const tabs = await fetch('http://127.0.0.1:9223/json').then((response) => response.json());
const page = tabs.find((tab) => tab.type === 'page');
if (!page) throw new Error('No Chrome debugging page found');

const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});
let nextId = 0;
const pending = new Map();
socket.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  if (!message.id) return;
  const callback = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) callback.reject(new Error(message.error.message));
  else callback.resolve(message.result);
});
function send(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}
async function waitFor(expression, timeout = 6000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    const result = await evaluate(expression);
    if (result) return result;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timed out waiting for ${expression}`);
}
async function navigate(path) {
  await send('Page.navigate', { url: `http://127.0.0.1:5173${path}` });
  await new Promise((resolve) => setTimeout(resolve, 700));
  await waitFor('document.readyState === "complete" && !!document.querySelector("main")');
}

const checks = [];
function check(label, condition, detail) {
  checks.push({ label, pass: Boolean(condition), detail });
}

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 900, deviceScaleFactor: 1, mobile: true });
await navigate('/');
await waitFor(`document.querySelectorAll('main a[href^="/doctors/"]').length > 0`);
const mobile = await evaluate('({width: innerWidth, scrollWidth: document.documentElement.scrollWidth, menu: !!document.querySelector("button[aria-controls=mobile-navigation]")})');
check('Mobile viewport has no horizontal overflow', mobile.scrollWidth <= mobile.width, mobile);
await evaluate('document.querySelector("button[aria-controls=mobile-navigation]").click()');
check('Mobile menu opens', await evaluate('!!document.querySelector("#mobile-navigation")'));
await evaluate(`document.querySelector('#mobile-navigation a[href="/services"]').click()`);
await waitFor('location.pathname === "/services"');
check('Mobile services link navigates and closes menu', await evaluate('location.pathname === "/services" && !document.querySelector("#mobile-navigation")'));
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await navigate('/services');
const menuButton = await evaluate(`(() => { const box = document.querySelector('button[aria-controls="services-menu"]').getBoundingClientRect(); return { x: box.left + box.width / 2, y: box.top + box.height / 2 }; })()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: menuButton.x, y: menuButton.y });
await waitFor(`!!document.querySelector('#services-menu')`);
await waitFor(`document.querySelectorAll('#services-menu a').length > 1`, 15000);
check('Desktop service menu lists live services', await evaluate(`document.querySelectorAll('#services-menu a').length > 1`));
await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
await waitFor(`!document.querySelector('#services-menu')`);
check('Escape closes desktop menu', await evaluate(`!document.querySelector('#services-menu')`));
await waitFor('document.querySelectorAll("button[aria-pressed]").length > 1');
await evaluate('document.querySelectorAll("button[aria-pressed]")[1].click()');
await waitFor('location.search.includes("category=")');
check('Service filter updates URL', await evaluate('location.search.includes("category=")'));
check('Desktop has no horizontal overflow', await evaluate('document.documentElement.scrollWidth <= innerWidth'));

await navigate('/doctors');
await waitFor('document.querySelectorAll("button[aria-pressed]").length > 1');
await evaluate('document.querySelectorAll("button[aria-pressed]")[1].click()');
await waitFor('location.search.includes("specialty=")');
check('Doctor filter updates URL', await evaluate('location.search.includes("specialty=")'));

await navigate('/contacts');
check('Contacts uses phone and map actions without dead form', await evaluate(`document.querySelectorAll('form').length === 0 && document.querySelectorAll('a[href^="tel:"]').length >= 2 && document.querySelectorAll('a[href*="google.com/maps"]').length >= 2`));

await navigate('/');
await waitFor(`!!document.querySelector('button[aria-controls^="faq-answer"]')`);
await evaluate(`document.querySelector('button[aria-controls^="faq-answer"]').click()`);
check('FAQ opens', await evaluate(`document.querySelector('button[aria-controls^="faq-answer"]').getAttribute('aria-expanded') === 'true'`));
await evaluate(`(() => { const input = document.querySelector('input[type="text"]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, 'Кардиолог'); input.dispatchEvent(new Event('input', { bubbles: true })); })()`);
await waitFor(`document.querySelectorAll('main a[href^="/doctors?specialty="]').length === 1`);
check('Symptom search finds a matching specialty', await evaluate(`document.querySelectorAll('main a[href^="/doctors?specialty="]').length === 1`));
await evaluate(`(() => { const input = document.querySelector('input[type="text"]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, 'not a symptom'); input.dispatchEvent(new Event('input', { bubbles: true })); })()`);
await waitFor(`!!document.querySelector('main [role="status"]')`);
check('Symptom search shows an empty state', await evaluate(`!!document.querySelector('main [role="status"]')`));
await evaluate(`document.querySelector('a[href="#review-list"]').click()`);
check('Reviews anchor resolves', await evaluate('location.hash === "#review-list" && !!document.querySelector("#review-list")'));
const heroAction = await evaluate(`(() => { const element = document.querySelector('main a.olam-action'); element.scrollIntoView(); const box = element.getBoundingClientRect(); return { x: box.left + box.width / 2, y: box.top + box.height / 2 }; })()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 0, y: 0 });
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: heroAction.x, y: heroAction.y });
await new Promise((resolve) => setTimeout(resolve, 400));
const hoverColor = await evaluate(`getComputedStyle(document.querySelector('main a.olam-action')).backgroundColor`);
check('Primary hover matches Figma blue', hoverColor === 'rgb(26, 69, 230)', hoverColor);

const routes = ['/', '/about', '/services', '/doctors', '/contacts', '/services/first-consultation-therapist', '/doctors/ivan-petrov'];
for (const width of [390, 768, 1440]) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  const overflow = [];
  for (const route of routes) {
    await navigate(route);
    const dimensions = await evaluate('({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth })');
    if (dimensions.scrollWidth > dimensions.width + 1) overflow.push({ route, ...dimensions });
  }
  check(`${width}px pages have no horizontal overflow`, overflow.length === 0, overflow);
}

for (const result of checks) console.log(`${result.pass ? 'PASS' : 'FAIL'} ${result.label}${result.detail ? ` ${JSON.stringify(result.detail)}` : ''}`);
socket.close();
if (checks.some((result) => !result.pass)) process.exitCode = 1;
