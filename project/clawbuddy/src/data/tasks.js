import { subMinutes, subHours } from 'date-fns';

const now = new Date();

export const activityFeed = [
  { emoji: '🤖', text: '<strong>Agent Alpha</strong> completed task "Refactor auth module"', time: subMinutes(now, 2) },
  { emoji: '🛡️', text: '<strong>Audit Bot</strong> flagged 2 security issues in PR #127',  time: subMinutes(now, 8) },
  { emoji: '📋', text: '<strong>Dispatch Bot</strong> assigned 3 new tasks to Agent Alpha',  time: subMinutes(now, 15) },
  { emoji: '🤖', text: '<strong>Agent Alpha</strong> pushed commit to feature/payments',       time: subMinutes(now, 22) },
  { emoji: '🛡️', text: '<strong>Audit Bot</strong> approved PR #125 — no issues found',       time: subHours(now, 1) },
  { emoji: '📋', text: '<strong>Dispatch Bot</strong> escalated task "DB migration" to high priority', time: subHours(now, 2) },
  { emoji: '🤖', text: '<strong>Agent Alpha</strong> deployed v2.4.1 to staging',              time: subHours(now, 3) },
  { emoji: '🛡️', text: '<strong>Audit Bot</strong> completed compliance scan — 100% pass',    time: subHours(now, 5) },
];

export const initialTasks = {
  todo: [
    { id: 't1', title: 'Implement WebSocket notifications', agent: '🤖', priority: 'high',   progress: 0  },
    { id: 't2', title: 'Design onboarding flow',           agent: '📋', priority: 'medium', progress: 0  },
    { id: 't3', title: 'Add rate limiting to API',         agent: '🛡️', priority: 'urgent', progress: 0  },
  ],
  doing: [
    { id: 't4', title: 'Refactor payment gateway',         agent: '🤖', priority: 'high',   progress: 65 },
    { id: 't5', title: 'Audit user permissions',           agent: '🛡️', priority: 'medium', progress: 40 },
  ],
  input: [
    { id: 't6', title: 'Choose analytics provider',        agent: '📋', priority: 'medium', progress: 30 },
    { id: 't7', title: 'Review infrastructure costs',      agent: '📋', priority: 'low',    progress: 20 },
  ],
  done: [
    { id: 't8',  title: 'Migrate database to v3 schema',   agent: '🤖', priority: 'high',   progress: 100 },
    { id: 't9',  title: 'Set up CI/CD pipeline',           agent: '🤖', priority: 'medium', progress: 100 },
    { id: 't10', title: 'Security scan on dependencies',   agent: '🛡️', priority: 'high',   progress: 100 },
  ],
};

export const columnMeta = {
  todo:  { label: 'To Do',      color: 'var(--text-secondary)' },
  doing: { label: 'Doing',      color: 'var(--accent-cyan)' },
  input: { label: 'Needs Input',color: 'var(--accent-amber)' },
  done:  { label: 'Done',       color: 'var(--accent-emerald)' },
};
