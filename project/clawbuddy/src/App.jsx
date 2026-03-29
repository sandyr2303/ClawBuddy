import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar    from './components/layout/Sidebar';
import TopBar     from './components/layout/TopBar';
import AmbientBackground from './components/layout/AmbientBackground';
import CommandDeck        from './components/views/CommandDeck';
import AgentProfiles      from './components/views/AgentProfiles';
import TaskBoard          from './components/views/TaskBoard';
import AILog              from './components/views/AILog';
import Council            from './components/views/Council';
import MeetingIntelligence from './components/views/MeetingIntelligence';

const VIEW_MAP = {
  deck:     CommandDeck,
  agents:   AgentProfiles,
  tasks:    TaskBoard,
  log:      AILog,
  council:  Council,
  meetings: MeetingIntelligence,
};

export default function App() {
  const [activeTab, setActiveTab]         = useState('deck');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const ActiveView = VIEW_MAP[activeTab];

  return (
    <>
      <AmbientBackground />
      <div className="app-layout">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
        />

        <div className={`main-area ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <TopBar activeTab={activeTab} />

          <div className="main-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <ActiveView />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}
