import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { initialTasks, columnMeta } from '../../data';
import { ProgressBar } from '../ui';
import { fadeUp } from '../../lib';

export default function TaskBoard() {
  const [tasks, setTasks]     = useState(initialTasks);
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);

  const onDragStart = useCallback((taskId, fromCol) => setDragging({ taskId, fromCol }), []);
  const onDragOver  = useCallback((e, colKey) => { e.preventDefault(); setDragOver(colKey); }, []);

  const onDrop = useCallback((e, toCol) => {
    e.preventDefault();
    if (!dragging) return;
    const { taskId, fromCol } = dragging;
    if (fromCol === toCol) { setDragging(null); setDragOver(null); return; }
    setTasks((prev) => {
      const task = prev[fromCol].find((t) => t.id === taskId);
      if (!task) return prev;
      return {
        ...prev,
        [fromCol]: prev[fromCol].filter((t) => t.id !== taskId),
        [toCol]:   [...prev[toCol], { ...task, progress: toCol === 'done' ? 100 : task.progress }],
      };
    });
    setDragging(null);
    setDragOver(null);
  }, [dragging]);

  return (
    <div className="kanban-board">
      {Object.keys(columnMeta).map((col) => (
        <div
          key={col}
          className="glass-card kanban-column"
          onDragOver={(e) => onDragOver(e, col)}
          onDrop={(e) => onDrop(e, col)}
          style={{
            borderTop:  `2px solid ${columnMeta[col].color}`,
            background: dragOver === col ? 'rgba(16,185,129,0.04)' : undefined,
          }}
        >
          <div className="kanban-column-header">
            <span className="kanban-column-title">{columnMeta[col].label}</span>
            <span className="kanban-column-count">{tasks[col].length}</span>
          </div>

          {tasks[col].map((task, i) => (
            <motion.div
              key={task.id}
              className="glass-card kanban-card"
              draggable
              onDragStart={() => onDragStart(task.id, col)}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ delay: i * 0.05 }}
            >
              <div className="kanban-card-title">{task.title}</div>
              <div className="kanban-card-meta">
                <span>{task.agent}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className={`priority-dot priority-${task.priority}`} />
                  <span style={{ textTransform: 'capitalize', fontSize: '0.72rem' }}>{task.priority}</span>
                </div>
              </div>
              {task.progress > 0 && task.progress < 100 && (
                <ProgressBar value={task.progress} showLabel />
              )}
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}
