// Deterministic mock data so the dashboard behaves consistently across runs.

const USERS = [
  'Jane Doe', 'Marcus Lee', 'Priya Nair', 'Sofia Reyes', 'Tom Becker',
  'Amara Obi', 'Liam Chen', 'Ines Duarte', 'Noah Kim', 'Grace Ono',
];
const ACTIONS = ['Purchase', 'Refund', 'Subscription', 'Upgrade', 'Cancellation'];
const STATUSES = ['Completed', 'Pending', 'Failed'];

function seededRandom(seed) {
  let value = seed;
  return function () {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

const rand = seededRandom(42);

function randomDateWithinLastDays(days) {
  const now = new Date('2024-06-30T12:00:00Z');
  const past = new Date(now.getTime() - rand() * days * 24 * 60 * 60 * 1000);
  return past.toISOString();
}

// 60 activity records spanning ~90 days for pagination + date filtering.
export const activityData = Array.from({ length: 60 }, (_, i) => {
  const amount = Math.round((rand() * 480 + 15) * 100) / 100;
  return {
    id: `txn_${10000 + i}`,
    user: USERS[Math.floor(rand() * USERS.length)],
    action: ACTIONS[Math.floor(rand() * ACTIONS.length)],
    amount,
    date: randomDateWithinLastDays(90),
    status: STATUSES[Math.floor(rand() * STATUSES.length)],
  };
}).sort((a, b) => new Date(b.date) - new Date(a.date));

// Daily revenue series for the last 90 days.
export const revenueData = Array.from({ length: 90 }, (_, i) => {
  const date = new Date('2024-06-30T00:00:00Z');
  date.setDate(date.getDate() - (89 - i));
  const base = 2000 + Math.sin(i / 6) * 600;
  const noise = rand() * 500;
  return {
    date: date.toISOString().slice(0, 10),
    revenue: Math.round(base + noise),
  };
});

export const trafficData = [
  { source: 'Organic Search', visits: 4820 },
  { source: 'Direct', visits: 3210 },
  { source: 'Social Media', visits: 2670 },
  { source: 'Referral', visits: 1490 },
  { source: 'Email', visits: 980 },
];

export const demographicsData = [
  { group: '18–24', value: 22 },
  { group: '25–34', value: 34 },
  { group: '35–44', value: 21 },
  { group: '45–54', value: 13 },
  { group: '55+', value: 10 },
];

export function filterByDateRange(records, dateField, start, end) {
  if (!start && !end) return records;
  const startTime = start ? new Date(start).getTime() : -Infinity;
  const endTime = end ? new Date(end).getTime() + (24 * 60 * 60 * 1000 - 1) : Infinity;
  return records.filter((r) => {
    const t = new Date(r[dateField]).getTime();
    return t >= startTime && t <= endTime;
  });
}
