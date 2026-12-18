// Run: node src/lib/calculator.check.ts  (Node 22.18+ strips types natively)
import assert from 'node:assert/strict';
import { adminCost, parseRate, money, missedInquiries } from './calculator.ts';

const d = adminCost(10, parseRate('25'));
assert.equal(d.monthlyHours, 43);
assert.equal(money(d.monthlyCost), '$1,075');
assert.equal(money(d.annualCost), '$12,900');
assert.deepEqual([d.low.hours, d.high.hours], [17, 22]);
assert.deepEqual([money(d.low.monthly), money(d.high.monthly)], ['$430', '$538']);
assert.deepEqual([money(d.low.annual), money(d.high.annual)], ['$5,160', '$6,450']);

assert.equal(parseRate(''), 25);           // blank -> default
assert.equal(parseRate('  '), 25);
assert.equal(parseRate('0'), 0);           // explicit $0 honored
assert.equal(adminCost(10, parseRate('0')).annualCost, 0);
assert.equal(parseRate('-40'), 0);         // negatives rejected
assert.equal(adminCost(-5, 25).annualCost, 0);

const m = missedInquiries(5, 50, 30, 2500, 20);
assert.equal(Math.round(m.jobs), 39);
assert.equal(money(m.revenue), '$97,500');
assert.equal(money(m.profit), '$19,500');
assert.equal(missedInquiries(5, 50, 30, -100, 20).revenue, 0);
console.log('calculator checks passed');
