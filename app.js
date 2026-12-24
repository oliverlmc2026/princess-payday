import { PERIOD_DAYS, addDays, parseDate, payPeriod } from './period.js';

const KEY = 'princess-payday';
const WEEK = '日一二三四五六';
const $ = (id) => document.getElementById(id);
const input = $('payday');

const md = (d) => `${d.getUTCMonth() + 1}月${d.getUTCDate()}日`;
const weekday = (d) => `星期${WEEK[d.getUTCDay()]}`;
const full = (d) => `${d.getUTCFullYear()}年${md(d)}（${weekday(d)}）`;

const store = {
  get() { try { return localStorage.getItem(KEY); } catch { return null; } },
  set(v) { try { localStorage.setItem(KEY, v); } catch { /* 私密瀏覽：唔記住都照用 */ } },
};

function today() {
  const n = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`;
}

function cell(date, payday, i) {
  const li = document.createElement('li');
  const isPayday = date.getTime() === payday.getTime();
  li.className = i < PERIOD_DAYS ? 'work' : isPayday ? 'pay' : 'gap';
  if (i === 0 || i === PERIOD_DAYS - 1) li.classList.add('edge');
  if (i === 0 || date.getUTCDate() === 1) {
    const month = document.createElement('small');
    month.textContent = `${date.getUTCMonth() + 1}月`;
    li.append(month);
  }
  const num = document.createElement('b');
  num.textContent = date.getUTCDate();
  li.append(num);
  if (isPayday) li.setAttribute('aria-label', `${md(date)} 出糧日`);
  return li;
}

let summary = '';

function render() {
  const payday = parseDate(input.value);
  $('result').hidden = !payday;
  $('empty').hidden = Boolean(payday);
  if (!payday) return;
  store.set(input.value);

  const { start, end } = payPeriod(payday);
  $('start').textContent = md(start);
  $('start-day').textContent = `${start.getUTCFullYear()}年 ${weekday(start)}`;
  $('end').textContent = md(end);
  $('end-day').textContent = `${end.getUTCFullYear()}年 ${weekday(end)}`;
  $('payday-text').textContent = `${md(payday)}（${weekday(payday)}）出糧`;
  // 4 個星期糧期，再加出糧嗰個星期，永遠啱啱好 5 行。
  $('days').replaceChildren(
    ...Array.from({ length: PERIOD_DAYS + 7 }, (_, i) => cell(addDays(start, i), payday, i)),
  );
  summary = `${full(payday)}出糧\n糧期：${full(start)}至${full(end)}，共 ${PERIOD_DAYS} 日`;
  $('copy').textContent = '複製結果';
}

input.addEventListener('input', render);
$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summary);
    $('copy').textContent = '已複製';
  } catch {
    $('copy').textContent = '複製唔到，請長按日期自行複製';
  }
});

input.value = parseDate(store.get()) ? store.get() : today();
render();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
