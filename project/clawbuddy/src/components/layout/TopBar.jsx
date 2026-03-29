import { useState } from 'react';
import { Search, Bell } from 'lucide-react';
import { TAB_LABEL, TAB_EMOJI } from '../../config/navigation';
import NotificationPanel, { getUnreadCount } from './NotificationPanel';

export default function TopBar({ activeTab }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = getUnreadCount();

  return (
    <>
      <header className="topbar">
        <div className="topbar-title">
          <span className="topbar-title-icon">{TAB_EMOJI[activeTab]}</span>
          {TAB_LABEL[activeTab] ?? 'Dashboard'}
        </div>

        <div className="topbar-spacer" />

        <div className="search-bar">
          <Search size={15} />
          <input placeholder="Search anything..." readOnly />
          <span className="search-shortcut">⌘K</span>
        </div>

        <div className="topbar-actions">
          <button className="topbar-btn" onClick={() => setNotifOpen(true)}>
            <Bell size={18} />
            {unread > 0 && <span className="notification-badge">{unread}</span>}
          </button>

          <div className="avatar" title="Sandeep">
            <span>SK</span>
            <span className="avatar-ring" />
          </div>
        </div>
      </header>

      <NotificationPanel isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  );
}
