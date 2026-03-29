import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { logEntries, logCategories } from '../../data';
import { formatDistanceToNow } from 'date-fns';
import { slideInLeft } from '../../lib';

export default function AILog() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? logEntries
    : logEntries.filter((e) => e.category === filter);

  return (
    <div>
      {/* Filter pills */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {Object.entries(logCategories).map(([key, cat]) => (
          <button
            key={key}
            className={`filter-pill ${filter === key ? 'active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Log feed */}
      <div className="glass-card" style={{ padding: '8px 0' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {filtered.map((entry, i) => (
              <motion.div
                key={entry.id}
                className={`log-entry ${entry.category}`}
                custom={i}
                variants={slideInLeft}
                initial="hidden"
                animate="show"
              >
                <span className="log-time">
                  {formatDistanceToNow(entry.time, { addSuffix: false })}
                </span>
                <div className="log-content">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className={`badge ${logCategories[entry.category]?.badgeClass ?? 'badge-gray'}`}>
                      {entry.category}
                    </span>
                    <span className="log-agent">{entry.agent}</span>
                  </div>
                  <div className="log-message">{entry.message}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
