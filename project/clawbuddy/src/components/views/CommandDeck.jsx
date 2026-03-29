import { motion } from 'framer-motion';
import { CheckCircle, Users, TrendingUp, Zap, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { dashboardMetrics, sparkSeries, activityFeed, agents } from '../../data';
import { useAnimatedNumber } from '../../hooks';
import { GlowCard, StatusDot } from '../ui';
import { fadeUp, staggerContainer } from '../../lib';

const ICON_MAP = { CheckCircle, Users, TrendingUp, Zap };

/** Mini sparkline SVG — rendered inline on each metric card */
function Sparkline({ data, color = '#10b981' }) {
  const W = 80, H = 28;
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((v - min) / range) * (H - 4) - 2;
    return `${x},${y}`;
  }).join(' ');
  const gradId = `spark${color.replace(/\W/g, '')}`;

  return (
    <svg width={W} height={H} style={{ opacity: 0.7 }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0"   />
        </linearGradient>
      </defs>
      <polyline fill="none" stroke={color} strokeWidth="1.5" points={pts} />
      <polygon  fill={`url(#${gradId})`} points={`0,${H} ${pts} ${W},${H}`} />
    </svg>
  );
}

function MetricCard({ metric, sparkData, index }) {
  const Icon = ICON_MAP[metric.icon];
  const val  = useAnimatedNumber(metric.value);

  return (
    <GlowCard>
      <div className="metric-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div className="metric-icon"><Icon size={20} /></div>
          <Sparkline data={sparkData} />
        </div>
        <div className="metric-value">{val}{metric.suffix ?? ''}</div>
        <div className="metric-label">{metric.label}</div>
        <div className={`metric-trend ${metric.trendUp ? '' : 'down'}`}>
          {metric.trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {metric.trend}
        </div>
      </div>
    </GlowCard>
  );
}

export default function CommandDeck() {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="show">
      {/* KPI row */}
      <motion.div className="grid-4" variants={staggerContainer}>
        {dashboardMetrics.map((m, i) => (
          <motion.div key={i} variants={fadeUp}>
            <MetricCard metric={m} sparkData={sparkSeries[i]} index={i} />
          </motion.div>
        ))}
      </motion.div>

      {/* Activity + Agent Status */}
      <motion.div className="split-60-40" style={{ marginTop: '20px' }} variants={fadeUp}>
        {/* Activity feed */}
        <div className="glass-card" style={{ padding: '22px' }}>
          <h3 className="section-header">Recent Activity</h3>
          <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
            {activityFeed.map((item, i) => (
              <motion.div
                key={i}
                className="activity-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
              >
                <span className="activity-emoji">{item.emoji}</span>
                <span className="activity-text" dangerouslySetInnerHTML={{ __html: item.text }} />
                <span className="activity-time">
                  {formatDistanceToNow(item.time, { addSuffix: false })} ago
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Agent status */}
        <div className="glass-card" style={{ padding: '22px' }}>
          <h3 className="section-header">Agent Status</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {agents.map((agent, i) => (
              <motion.div
                key={agent.id}
                className="glass-card glow-hover"
                style={{ padding: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <StatusDot status={agent.status} />
                <span style={{ fontSize: '1.3rem' }}>{agent.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{agent.name}</div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    {agent.currentActivity}
                  </div>
                </div>
                <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {formatDistanceToNow(agent.lastSeen, { addSuffix: false })} ago
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
