import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { formatDistanceToNow, subMinutes, subHours } from 'date-fns';

const now = new Date();

const NOTIFICATIONS = [
  { id: 1, type: 'success', unread: true,  icon: '🤖', title: 'Agent Alpha',  text: 'Completed "Refactor auth module" — 47 tests passing, ready for review.', time: subMinutes(now, 3)  },
  { id: 2, type: 'warning', unread: true,  icon: '🛡️', title: 'Audit Bot',    text: 'Found 2 medium-severity vulnerabilities in lodash dependency. Action required.', time: subMinutes(now, 12) },
  { id: 3, type: 'info',    unread: true,  icon: '📋', title: 'Dispatch Bot', text: 'Sprint review meeting starts in 30 minutes. 3 items still in progress.', time: subMinutes(now, 28) },
  { id: 4, type: 'success', unread: false, icon: '🤖', title: 'Agent Alpha',  text: 'Deployed v2.4.1 to staging environment successfully.',                 time: subHours(now, 2) },
  { id: 5, type: 'info',    unread: false, icon: '🛡️', title: 'Audit Bot',    text: 'Weekly compliance scan completed — 100% pass rate. Report available.',  time: subHours(now, 5) },
  { id: 6, type: 'warning', unread: false, icon: '📋', title: 'Dispatch Bot', text: 'Database backup completed. Staging env is now available.',                time: subHours(now, 8) },
];

const TYPE_STYLES = {
  success: { color: 'var(--accent-emerald)', glow: '0 0 12px rgba(16,185,129,0.15)' },
  warning: { color: 'var(--accent-amber)',   glow: '0 0 12px rgba(245,158,11,0.15)'  },
  info:    { color: 'var(--accent-cyan)',    glow: '0 0 12px rgba(6,182,212,0.15)'   },
};

/** Called by TopBar to render the unread badge count. */
export function getUnreadCount() {
  return NOTIFICATIONS.filter((n) => n.unread).length;
}

export default function NotificationPanel({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="notification-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="notification-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="notification-header">
              <h3>Notifications</h3>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button className="btn btn-ghost" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                  Mark all read
                </button>
                <button className="btn btn-ghost" onClick={onClose} style={{ padding: '4px 8px' }}>
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="notification-list">
              {NOTIFICATIONS.map((notif, i) => {
                const style = TYPE_STYLES[notif.type];
                return (
                  <motion.div
                    key={notif.id}
                    className={`notification-item ${notif.unread ? 'unread' : ''}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    style={notif.unread ? { boxShadow: style.glow } : {}}
                  >
                    <div className="notification-item-header">
                      <span style={{ fontSize: '1.1rem' }}>{notif.icon}</span>
                      <span style={{ fontWeight: 600, fontSize: '0.82rem', color: style.color }}>
                        {notif.title}
                      </span>
                      <span className="notification-item-time">
                        {formatDistanceToNow(notif.time, { addSuffix: false })} ago
                      </span>
                    </div>
                    <div className="notification-item-text">{notif.text}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
