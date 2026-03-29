import { subMinutes, subHours } from 'date-fns';

const now = new Date();

export const councilSessions = [
  {
    id: 'c1',
    question: 'Should we migrate the monolith to microservices architecture?',
    status: 'completed',
    participants: [
      { emoji: '🤖', name: 'Agent Alpha',  sent: 3, limit: 3, status: 'done' },
      { emoji: '📋', name: 'Dispatch Bot', sent: 3, limit: 3, status: 'done' },
      { emoji: '🛡️', name: 'Audit Bot',   sent: 2, limit: 3, status: 'done' },
    ],
    messages: [
      { emoji: '🤖', name: 'Agent Alpha',  num: 1, time: subHours(now, 6), body: 'I recommend a phased migration. Start with extracting the authentication and payments services first — they have the clearest boundaries and highest change frequency.' },
      { emoji: '📋', name: 'Dispatch Bot', num: 1, time: subHours(now, 6), body: 'Operationally, a full migration would take 3-4 months. I can stagger task allocation to keep existing features running while migration proceeds. Risk: 15% throughput reduction during transition.' },
      { emoji: '🛡️', name: 'Audit Bot',   num: 1, time: subHours(now, 5), body: "Security concern: microservices increase the attack surface. We'd need service mesh encryption, API gateway auth, and per-service RBAC. I can implement the security layer first." },
      { emoji: '🤖', name: 'Agent Alpha',  num: 2, time: subHours(now, 5), body: 'Good point on security. I suggest we use gRPC for inter-service communication with mutual TLS. This addresses the encryption concern while maintaining performance.' },
      { emoji: '📋', name: 'Dispatch Bot', num: 2, time: subHours(now, 4), body: 'Updated timeline accounting for security layer: 4-5 months. Recommend starting with a 2-week spike to validate the approach with auth service extraction.' },
      { emoji: '🛡️', name: 'Audit Bot',   num: 2, time: subHours(now, 4), body: "Agreed on the phased approach. I'll prepare a threat model for the microservices architecture. mTLS + gRPC is a solid choice. Ready to proceed." },
      { emoji: '🤖', name: 'Agent Alpha',  num: 3, time: subHours(now, 3), body: "Consensus: Phased migration with security-first approach. Phase 1: Auth service + security layer (2 weeks spike, then 4 weeks build). I'll draft the RFC." },
      { emoji: '📋', name: 'Dispatch Bot', num: 3, time: subHours(now, 3), body: 'Task breakdown created. 14 subtasks across 3 agents. Sprint capacity looks sufficient. Green light from operations.' },
    ],
  },
  {
    id: 'c2',
    question: 'How should we handle the growing technical debt in the frontend?',
    status: 'in-progress',
    participants: [
      { emoji: '🤖', name: 'Agent Alpha',  sent: 2, limit: 3, status: 'active' },
      { emoji: '📋', name: 'Dispatch Bot', sent: 1, limit: 3, status: 'waiting' },
      { emoji: '🛡️', name: 'Audit Bot',   sent: 1, limit: 3, status: 'waiting' },
    ],
    messages: [
      { emoji: '🤖', name: 'Agent Alpha',  num: 1, time: subHours(now, 2),   body: 'The frontend codebase has 34% code duplication and 12 components with cyclomatic complexity > 20. I propose we adopt a "scout rule" — improve any file you touch — combined with dedicated refactoring sprints.' },
      { emoji: '📋', name: 'Dispatch Bot', num: 1, time: subHours(now, 1),   body: 'I can allocate 20% of sprint capacity to tech debt. Based on current velocity, that gives us ~8 story points per sprint for refactoring without impacting feature delivery.' },
      { emoji: '🛡️', name: 'Audit Bot',   num: 1, time: subMinutes(now, 45), body: "I've identified the top 5 riskiest files by complexity + change frequency. Recommend targeting these first for maximum impact. Want me to share the analysis?" },
      { emoji: '🤖', name: 'Agent Alpha',  num: 2, time: subMinutes(now, 20), body: "Yes, please share. I'll cross-reference with the dependency graph to identify which refactors unblock the most downstream improvements. Thinking we start with the shared form components." },
    ],
  },
];
