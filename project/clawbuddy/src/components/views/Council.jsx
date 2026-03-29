import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { councilSessions } from '../../data';
import { GlowCard, Badge, StatusDot } from '../ui';
import { fadeUp, staggerSlow } from '../../lib';
import { formatDistanceToNow } from 'date-fns';

export default function Council() {
  const [expanded, setExpanded] = useState(null);
  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id));

  return (
    <motion.div initial="hidden" animate="show" variants={staggerSlow}>
      {councilSessions.map((session) => {
        const isCompleted  = session.status === 'completed';
        const accentColor  = isCompleted ? 'var(--accent-emerald)' : 'var(--accent-cyan)';
        const badgeColor   = isCompleted ? 'emerald' : 'cyan';
        const gradientBase = isCompleted
          ? 'rgba(16,185,129,0.3), rgba(6,182,212,0.12), rgba(16,185,129,0.2)'
          : 'rgba(6,182,212,0.3), rgba(167,139,250,0.12), rgba(6,182,212,0.2)';

        return (
          <motion.div key={session.id} variants={fadeUp} style={{ marginBottom: '16px' }}>
            <GlowCard
              gradientColors={gradientBase.split(', ')}
              className="council-card"
              style={{ borderLeft: `3px solid ${accentColor}`, cursor: 'pointer' }}
            >
              <div onClick={() => toggle(session.id)}>
                <div className="flex-between" style={{ marginBottom: '12px' }}>
                  <Badge color={badgeColor}>{session.status}</Badge>
                  {expanded === session.id
                    ? <ChevronUp size={18} color="var(--text-muted)" />
                    : <ChevronDown size={18} color="var(--text-muted)" />}
                </div>

                <div className="council-question">{session.question}</div>

                <div className="council-participants">
                  {session.participants.map((p, i) => (
                    <span key={i} className="participant-chip">
                      <span>{p.emoji}</span>
                      <span style={{ fontWeight: 500 }}>{p.name}</span>
                      <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.66rem' }}>
                        {p.sent}/{p.limit}
                      </span>
                      <StatusDot
                        status={p.status === 'done' ? 'active' : p.status === 'active' ? 'idle' : 'offline'}
                        size={6}
                      />
                    </span>
                  ))}
                </div>
              </div>

              {/* Expanded messages */}
              <AnimatePresence>
                {expanded === session.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border-surface)' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {session.messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        className="council-message"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{msg.emoji}</span>
                        <div className="council-msg-content">
                          <div className="council-msg-header">
                            <span className="council-msg-name">{msg.name}</span>
                            <span className="council-msg-num">#{msg.num}</span>
                            <span className="council-msg-time">
                              {formatDistanceToNow(msg.time, { addSuffix: false })} ago
                            </span>
                          </div>
                          <div className="council-msg-body">{msg.body}</div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </GlowCard>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
