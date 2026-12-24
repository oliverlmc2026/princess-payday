// 日期一律用 UTC 午夜嘅日數計，避開夏令時間轉鐘。
const DAY = 86400000;
const FRIDAY = 5;
export const PERIOD_DAYS = 28;

export const addDays = (date, n) => new Date(date.getTime() + n * DAY);

/** "2026-12-24" → Date（UTC 午夜）；唔係有效日期就回傳 null。 */
export function parseDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? '');
  if (!m) return null;
  const date = new Date(Date.UTC(+m[1], m[2] - 1, +m[3]));
  return date.toISOString().slice(0, 10) === text ? date : null;
}

/**
 * 完結日 = 出糧日之前最近嗰個星期五（出糧日本身係星期五，就用再上一個）。
 * 開始日 = 連埋完結日向前數 28 日。
 */
export function payPeriod(payday) {
  const back = (payday.getUTCDay() - FRIDAY + 7) % 7 || 7;
  const end = addDays(payday, -back);
  return { start: addDays(end, 1 - PERIOD_DAYS), end };
}
