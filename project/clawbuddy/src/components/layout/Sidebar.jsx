import { motion } from 'framer-motion';
import { Settings, PanelLeftClose, PanelLeft } from 'lucide-react';
import { NAV_ITEMS } from '../../config/navigation';

export default function Sidebar({ activeTab, onTabChange, collapsed, onToggle }) {
  return (
    <motion.aside
      className={`sidebar ${collapsed ? 'collapsed' : ''}`}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Brand */}
      <div className="sidebar-brand">
        <span className="sidebar-brand-icon">🐾</span>
        {!collapsed && (
          <motion.div
            className="sidebar-brand-text"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2>ClawBuddy</h2>
            <p>Command Center</p>
          </motion.div>
        )}
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item, i) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <motion.button
              key={item.key}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => onTabChange(item.key)}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.04 }}
              title={collapsed ? item.label : undefined}
            >
              <span className="sidebar-item-icon"><Icon size={18} /></span>
              {!collapsed && <span>{item.label}</span>}
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <button className="sidebar-item" title={collapsed ? 'Settings' : undefined}>
          <span className="sidebar-item-icon"><Settings size={18} /></span>
          {!collapsed && <span>Settings</span>}
        </button>
        <button className="sidebar-toggle" onClick={onToggle}>
          <span className="sidebar-item-icon">
            {collapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
          </span>
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </motion.aside>
  );
}
