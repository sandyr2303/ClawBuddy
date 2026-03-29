import { subMinutes, subHours, subDays } from 'date-fns';

const now = new Date();

export const logEntries = [
  {
    id: 'l1', category: 'observation', agent: '🛡️ Audit Bot',
    message: 'Detected unusual API response times on /api/users endpoint. Average latency increased from 120ms to 340ms over the last hour.',
    time: subMinutes(now, 3),
  },
  {
    id: 'l2', category: 'general', agent: '🤖 Agent Alpha',
    message: 'Completed refactoring of the authentication module. All 47 tests passing. Ready for code review.',
    time: subMinutes(now, 10),
  },
  {
    id: 'l3', category: 'reminder', agent: '📋 Dispatch Bot',
    message: 'Sprint review meeting scheduled for tomorrow at 10:00 AM. 3 tasks still in progress — consider prioritizing.',
    time: subMinutes(now, 25),
  },
  {
    id: 'l4', category: 'fyi', agent: '🛡️ Audit Bot',
    message: 'New dependency lodash@4.17.22 added. No known CVEs found. License: MIT ✓',
    time: subMinutes(now, 40),
  },
  {
    id: 'l5', category: 'observation', agent: '🤖 Agent Alpha',
    message: 'The payments module is using a deprecated Stripe API version (2023-10-16). Recommend upgrading to 2026-02-01.',
    time: subHours(now, 1),
  },
  {
    id: 'l6', category: 'general', agent: '📋 Dispatch Bot',
    message: 'Rebalanced task queue. Moved 2 low-priority items from Agent Alpha to Audit Bot to optimize throughput.',
    time: subHours(now, 2),
  },
  {
    id: 'l7', category: 'reminder', agent: '📋 Dispatch Bot',
    message: 'Database backup scheduled to run at midnight. Ensure staging environment is idle.',
    time: subHours(now, 3),
  },
  {
    id: 'l8', category: 'fyi', agent: '🤖 Agent Alpha',
    message: 'Deployed feature flag "dark-mode-v2". Currently enabled for 10% of users. Monitoring performance metrics.',
    time: subHours(now, 4),
  },
  {
    id: 'l9', category: 'observation', agent: '🛡️ Audit Bot',
    message: 'SSL certificate for api.clawbuddy.io expires in 14 days. Auto-renewal is configured but flagging for visibility.',
    time: subHours(now, 6),
  },
  {
    id: 'l10', category: 'general', agent: '🛡️ Audit Bot',
    message: 'Weekly compliance report generated. 0 critical findings, 2 minor recommendations. Full report at /reports/weekly-23.pdf',
    time: subDays(now, 1),
  },
];

export const logCategories = {
  all:         { label: 'All',         badgeClass: '' },
  observation: { label: 'Observation', badgeClass: 'badge-emerald' },
  general:     { label: 'General',     badgeClass: 'badge-gray' },
  reminder:    { label: 'Reminder',    badgeClass: 'badge-amber' },
  fyi:         { label: 'FYI',         badgeClass: 'badge-cyan' },
};
