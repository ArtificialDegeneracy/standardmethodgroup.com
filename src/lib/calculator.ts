// Shared calculator math. Calculator.astro uses it for the server-rendered defaults and the
// interactive script, so the static HTML and the live figures can't drift apart.

export const DEFAULT_RATE = 25;

// Negative values (typed or pasted) count as 0. NaN counts as 0.
export const nonNegative = (value: number) => (Number.isFinite(value) && value > 0 ? value : 0);

// Blank rate field means "use the default". An explicit 0 is honored.
export const parseRate = (raw: string) => (raw.trim() === '' ? DEFAULT_RATE : nonNegative(Number(raw)));

export const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

export function adminCost(hoursPerWeek: number, rate: number) {
  const hours = nonNegative(hoursPerWeek);
  const r = nonNegative(rate);
  const monthlyHours = Math.round(hours * 4.33);
  const monthlyCost = monthlyHours * r;
  const annualCost = 12 * monthlyCost;
  // 40% and 50% apply to the unrounded figures; rounding happens only when displayed.
  const range = (pct: number) => ({
    hours: Math.round(monthlyHours * pct),
    monthly: monthlyCost * pct,
    annual: annualCost * pct,
  });
  return { hours, monthlyHours, monthlyCost, annualCost, low: range(0.4), high: range(0.5) };
}

export function missedInquiries(perWeek: number, sharePct: number, closePct: number, jobValue: number, marginPct: number) {
  const jobs = nonNegative(perWeek) * 52 * (nonNegative(sharePct) / 100) * (nonNegative(closePct) / 100);
  const revenue = jobs * nonNegative(jobValue);
  return { jobs, revenue, profit: revenue * (nonNegative(marginPct) / 100) };
}
