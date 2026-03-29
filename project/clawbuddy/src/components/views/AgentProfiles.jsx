import { motion } from 'framer-motion';
import { agents } from '../../data';
import { GlowCard, Badge, StatusDot } from '../ui';
import { staggerSlow, fadeUp } from '../../lib';

export default function AgentProfiles() {
  return (
    <motion.div className="grid-3" variants={staggerSlow} initial="hidden" animate="show">
      {agents.map((agent) => (
        <motion.div key={agent.id} variants={fadeUp}>
          <GlowCard
            gradientColors={[
              `${agent.accentColor}40`,
              'rgba(6,182,212,0.15)',
              `${agent.accentColor}30`,
            ]}
            className="agent-card"
          >
            <div
              className={`agent-status-ring ${agent.status === 'idle' ? 'idle' : ''}`}
              style={{ display: 'inline-block', borderRadius: '50%', padding: '4px' }}
            >
              <div className="agent-emoji">{agent.emoji}</div>
            </div>

            <div className="agent-name">{agent.name}</div>
            <div className="agent-subtitle">{agent.subtitle}</div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '10px', flexWrap: 'wrap' }}>
              <Badge
                style={{ background: `${agent.accentColor}1a`, color: agent.accentColor }}
              >
                {agent.type}
              </Badge>
              <Badge color="gray">{agent.role}</Badge>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '14px' }}>
              <StatusDot status={agent.status} />
              <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                {agent.status}
              </span>
            </div>

            <div className="agent-stats">
              <div>
                <span className="agent-stat-value">{agent.tasksCompleted}</span>
                <span className="agent-stat-label">Tasks</span>
              </div>
              <div>
                <span className="agent-stat-value">{agent.accuracy}%</span>
                <span className="agent-stat-label">Accuracy</span>
              </div>
            </div>

            <div className="agent-skills">
              {agent.skills.map((skill) => (
                <Badge key={skill} color="gray" className="glow-hover" style={{ fontSize: '0.66rem' }}>
                  {skill}
                </Badge>
              ))}
            </div>

            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              View Details
            </button>
          </GlowCard>
        </motion.div>
      ))}
    </motion.div>
  );
}
