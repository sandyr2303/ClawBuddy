export const dashboardMetrics = [
  { label: 'Tasks Completed', value: 785, trend: '+12%', trendUp: true, icon: 'CheckCircle' },
  { label: 'Active Agents',   value: 3,   trend: 'All online', trendUp: true, icon: 'Users' },
  { label: 'Success Rate',    value: 98.7, suffix: '%', trend: '+0.3%', trendUp: true, icon: 'TrendingUp' },
  { label: 'Avg Response',    value: 1.2,  suffix: 's', trend: '-0.1s', trendUp: true, icon: 'Zap' },
];

/** Sparkline series — one per metric card (8 data points each) */
export const sparkSeries = [
  [12, 18, 15, 22, 28, 25, 32, 30],
  [1,  2,  2,  3,  3,  3,  3,  3 ],
  [97, 97.5, 98, 97.8, 98.2, 98.5, 98.3, 98.7],
  [1.8, 1.6, 1.5, 1.4, 1.3, 1.3, 1.2, 1.2],
];
