const avatarColors = [
  '#60a5fa', '#a78bfa', '#34d399', '#fb923c',
  '#818cf8', '#2dd4bf', '#f87171', '#fbbf24',
];

export const meetingTypes = [
  { value: 'standup',   label: 'Standup',   color: '#818cf8' },
  { value: 'sales',     label: 'Sales',     color: '#34d399' },
  { value: 'interview', label: 'Interview', color: '#f87171' },
  { value: 'all-hands', label: 'All-Hands', color: '#fbbf24' },
  { value: '1-on-1',    label: '1-on-1',    color: '#60a5fa' },
  { value: 'planning',  label: 'Planning',  color: '#2dd4bf' },
  { value: 'team',      label: 'Team',      color: '#fb923c' },
];

export function getMeetingTypeColor(type) {
  return meetingTypes.find((t) => t.value === type)?.color ?? '#9ca3af';
}

export function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

export function getInitials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export const meetings = [
  {
    id: 'm1', type: 'standup', title: 'Weekly Standup with Engineering', date: '2026-03-25T10:00:00Z',
    duration_minutes: 30, duration_display: '30m',
    attendees: ['Alice Chen', 'Bob Kumar', 'Charlie Zhang'],
    summary: 'Discussed sprint progress. Backend API is 80% complete. Frontend components are being refactored. Alice will focus on the auth flow this week. Bob is blocked on the database migration — needs DevOps support.',
    action_items: [
      { task: 'Review PR #42 for auth changes',    assignee: 'Alice Chen',   done: false },
      { task: 'Update API docs for v2 endpoints',  assignee: 'Bob Kumar',    done: true  },
      { task: 'Set up staging DB instance',        assignee: 'Charlie Zhang', done: false },
    ],
    ai_insights: '30 min meeting with 3 attendees. 67% of action items completed. Key blocker: database migration.',
    sentiment: 'positive', has_external_participants: false, external_domains: [],
  },
  {
    id: 'm2', type: 'standup', title: 'Daily Sync — Mobile Team', date: '2026-03-26T09:00:00Z',
    duration_minutes: 15, duration_display: '15m',
    attendees: ['Diana Fox', 'Ethan Park'],
    summary: 'Quick sync on mobile app release. iOS build is ready for TestFlight. Android has one remaining crash on Samsung devices. Targeting Thursday for both platforms.',
    action_items: [{ task: 'Fix Samsung crash in image picker', assignee: 'Ethan Park', done: false }],
    ai_insights: '15 min meeting with 2 attendees. Efficient standup. One blocking issue identified.',
    sentiment: 'neutral', has_external_participants: false, external_domains: [],
  },
  {
    id: 'm3', type: 'sales', title: 'Enterprise Demo — Acme Corp', date: '2026-03-24T14:00:00Z',
    duration_minutes: 45, duration_display: '45m',
    attendees: ['Frank Lee', 'Grace Hernandez', 'John Smith (Acme)', 'Sarah Johnson (Acme)'],
    summary: 'Presented ClawBuddy enterprise features to Acme Corp. They were impressed with the multi-agent orchestration and security scanning capabilities. Main concern: SOC 2 compliance timeline.',
    action_items: [
      { task: 'Send SOC 2 compliance roadmap',       assignee: 'Frank Lee',       done: false },
      { task: 'Prepare custom pricing proposal',     assignee: 'Grace Hernandez', done: false },
      { task: 'Schedule follow-up demo with CTO',    assignee: 'Frank Lee',       done: true  },
    ],
    ai_insights: '45 min meeting with 4 attendees (2 external). High engagement from Acme CTO. Strong buying signals detected.',
    sentiment: 'positive', has_external_participants: true, external_domains: ['acme.com'],
  },
  {
    id: 'm4', type: 'sales', title: 'Partnership Call — TechFlow Inc', date: '2026-03-22T11:00:00Z',
    duration_minutes: 60, duration_display: '1h',
    attendees: ['Frank Lee', 'Maria Santos (TechFlow)', 'Tom Baker (TechFlow)'],
    summary: 'Explored integration partnership with TechFlow. Their workflow tool could complement our AI agent platform. Discussed API integration points and revenue sharing model.',
    action_items: [
      { task: 'Draft integration API spec',          assignee: 'Frank Lee', done: false },
      { task: 'Review TechFlow SDK documentation',  assignee: 'Frank Lee', done: false },
    ],
    ai_insights: '1h meeting with 3 attendees (2 external). Partnership opportunity. Revenue impact: $50k-100k ARR.',
    sentiment: 'positive', has_external_participants: true, external_domains: ['techflow.io'],
  },
  {
    id: 'm5', type: 'interview', title: 'Technical Interview — Senior Backend Engineer', date: '2026-03-23T15:00:00Z',
    duration_minutes: 60, duration_display: '1h',
    attendees: ['Alice Chen', 'Bob Kumar', 'Candidate: Jordan Rivera'],
    summary: 'Interviewed Jordan for Senior Backend Engineer role. Strong system design skills. Excellent knowledge of distributed systems. Coding exercise: built a message queue in 40 minutes. Recommendation: Strong Hire.',
    action_items: [
      { task: 'Submit interview scorecard',     assignee: 'Alice Chen', done: true  },
      { task: 'Coordinating with HR for offer', assignee: 'Bob Kumar',  done: false },
    ],
    ai_insights: '1h interview. Candidate scored 4.5/5. Strong hire recommendation from both interviewers.',
    sentiment: 'positive', has_external_participants: false, external_domains: [],
  },
  {
    id: 'm6', type: 'all-hands', title: 'Monthly All-Hands — March 2026', date: '2026-03-20T16:00:00Z',
    duration_minutes: 75, duration_display: '1h 15m',
    attendees: ['Alice Chen', 'Bob Kumar', 'Charlie Zhang', 'Diana Fox', 'Ethan Park', 'Frank Lee', 'Grace Hernandez'],
    summary: 'Monthly company update. Revenue up 23% MoM. Agent Alpha processed 12,000 tasks this month. New enterprise tier launching in April. Team growing — 2 new hires starting next month.',
    action_items: [
      { task: 'Prepare enterprise tier launch materials', assignee: 'Grace Hernandez', done: false },
      { task: 'Set up Innovation Friday schedule',       assignee: 'Diana Fox',        done: false },
    ],
    ai_insights: '1h 15m meeting with 7 attendees. Revenue growth: 23%. Key announcement: enterprise tier launch.',
    sentiment: 'positive', has_external_participants: false, external_domains: [],
  },
  {
    id: 'm7', type: '1-on-1', title: '1:1 — Alice & Bob (Lead Sync)', date: '2026-03-26T13:00:00Z',
    duration_minutes: 30, duration_display: '30m',
    attendees: ['Alice Chen', 'Bob Kumar'],
    summary: "Discussed Q2 roadmap priorities. Aligned on moving auth service to microservices first. Bob's career growth — interested in tech lead track. Alice to advocate for promotion in next cycle.",
    action_items: [
      { task: 'Draft Q2 roadmap document',         assignee: 'Alice Chen', done: false },
      { task: 'Prepare tech lead self-assessment', assignee: 'Bob Kumar',  done: false },
    ],
    ai_insights: '30 min 1:1. Career development discussion. Q2 planning alignment.',
    sentiment: 'positive', has_external_participants: false, external_domains: [],
  },
  {
    id: 'm8', type: '1-on-1', title: '1:1 — Diana & Ethan (Mobile Review)', date: '2026-03-27T10:30:00Z',
    duration_minutes: 25, duration_display: '25m',
    attendees: ['Diana Fox', 'Ethan Park'],
    summary: 'Reviewed mobile app metrics. Crash rate down to 0.3%. User retention improved by 8% after push notification optimization. Discussed Ethan taking ownership of the React Native bridge module.',
    action_items: [{ task: 'Write RFC for RN bridge refactor', assignee: 'Ethan Park', done: false }],
    ai_insights: '25 min 1:1. Performance metrics review. Ownership transition discussed.',
    sentiment: 'positive', has_external_participants: false, external_domains: [],
  },
  {
    id: 'm9', type: 'planning', title: 'Sprint Planning — Sprint 24', date: '2026-03-21T10:00:00Z',
    duration_minutes: 90, duration_display: '1h 30m',
    attendees: ['Alice Chen', 'Bob Kumar', 'Charlie Zhang', 'Diana Fox'],
    summary: 'Planned Sprint 24 backlog. 42 story points committed. Priority items: auth microservice extraction (13 pts), frontend component library (8 pts), mobile release (5 pts). Buffer: 16 pts for bug fixes.',
    action_items: [
      { task: 'Break down auth microservice epic',          assignee: 'Alice Chen',   done: true  },
      { task: 'Create Jira tickets for component lib',      assignee: 'Charlie Zhang', done: true  },
      { task: 'Update sprint board with committed items',   assignee: 'Bob Kumar',    done: false },
    ],
    ai_insights: '1h 30m planning session. 42 points committed vs 38 average. Slight overcommit risk.',
    sentiment: 'neutral', has_external_participants: false, external_domains: [],
  },
  {
    id: 'm10', type: 'team', title: 'Backend Team Retro', date: '2026-03-19T14:00:00Z',
    duration_minutes: 45, duration_display: '45m',
    attendees: ['Alice Chen', 'Bob Kumar', 'Charlie Zhang'],
    summary: 'Sprint 23 retrospective. Went well: deployment automation saved 4 hours/week. To improve: code review turnaround time (currently 18 hours avg). Action: implement review SLA of 4 business hours.',
    action_items: [
      { task: 'Set up code review SLA alerts',   assignee: 'Charlie Zhang', done: false },
      { task: 'Document review best practices',  assignee: 'Alice Chen',   done: false },
    ],
    ai_insights: '45 min retro with 3 attendees. Key improvement area: code review speed.',
    sentiment: 'neutral', has_external_participants: false, external_domains: [],
  },
];
