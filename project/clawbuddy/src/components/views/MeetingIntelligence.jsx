import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, TrendingUp, CheckSquare, Clock, Search, Globe,
  Sparkles, ChevronDown, ChevronUp, ExternalLink, Share2,
} from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip,
} from 'recharts';
import { meetings, meetingTypes, getMeetingTypeColor } from '../../data';
import { getAvatarColor, getInitials, fadeUp, staggerSlow } from '../../lib';
import { useAnimatedNumber } from '../../hooks';
import { GlowCard, Badge } from '../ui';
import { format, parseISO, isAfter, subDays } from 'date-fns';
import DOMPurify from 'dompurify';

const PAGE_SIZE = 25;

const KPI_META = [
  { icon: Calendar,    label: 'Total Meetings',    value: 247 },
  { icon: TrendingUp,  label: 'This Week',          value: 8   },
  { icon: CheckSquare, label: 'Open Action Items',  value: 12  },
  { icon: Clock,       label: 'Avg Duration',       value: null, display: '34m' },
];

function KPICard({ icon: Icon, label, value, display }) {
  const animated = useAnimatedNumber(value ?? 0);
  return (
    <GlowCard>
      <div className="metric-card">
        <div className="metric-icon"><Icon size={20} /></div>
        <div className="metric-value">{display ?? animated}</div>
        <div className="metric-label">{label}</div>
      </div>
    </GlowCard>
  );
}

function Charts() {
  const typeCounts = useMemo(() => {
    const counts = {};
    meetings.forEach((m) => { counts[m.type] = (counts[m.type] || 0) + 1; });
    return meetingTypes.filter((t) => counts[t.value]).map((t) => ({
      name:  t.label,
      value: counts[t.value],
      color: t.color,
    }));
  }, []);

  const monthlyData = useMemo(() => {
    const months = {};
    meetings.forEach((m) => {
      const month = format(parseISO(m.date), 'MMM');
      months[month] = (months[month] || 0) + 1;
    });
    return Object.entries(months).map(([name, count]) => ({ name, count }));
  }, []);

  const tooltipStyle = {
    background: 'rgba(14,18,30,0.95)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#f1f5f9',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.78rem',
  };

  return (
    <div className="grid-2" style={{ marginBottom: '20px' }}>
      <motion.div variants={fadeUp}>
        <GlowCard className="chart-container">
          <div className="chart-title">Meeting Type Distribution</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={typeCounts} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {typeCounts.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '8px' }}>
            {typeCounts.map((t, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: t.color, display: 'inline-block', boxShadow: `0 0 6px ${t.color}40` }} />
                {t.name}
              </span>
            ))}
          </div>
        </GlowCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlowCard className="chart-container">
          <div className="chart-title">Monthly Trend</div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#10b981" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <Bar dataKey="count" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlowCard>
      </motion.div>
    </div>
  );
}

export default function MeetingIntelligence() {
  const [search,       setSearch]       = useState('');
  const [typeFilter,   setTypeFilter]   = useState([]);
  const [dateRange,    setDateRange]    = useState('all');
  const [hasActions,   setHasActions]   = useState(false);
  const [externalOnly, setExternalOnly] = useState(false);
  const [sortBy,       setSortBy]       = useState('recent');
  const [expandedId,   setExpandedId]   = useState(null);
  const [page,         setPage]         = useState(1);

  const toggleType = (type) => {
    setTypeFilter((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
    setPage(1);
  };

  const filtered = useMemo(() => {
    let result = [...meetings];
    if (search)              { const q = search.toLowerCase(); result = result.filter((m) => m.title.toLowerCase().includes(q)); }
    if (typeFilter.length)   { result = result.filter((m) => typeFilter.includes(m.type)); }
    if (dateRange !== 'all') { const cut = subDays(new Date(), { '7d': 7, '30d': 30, '90d': 90 }[dateRange]); result = result.filter((m) => isAfter(parseISO(m.date), cut)); }
    if (hasActions)          { result = result.filter((m) => m.action_items?.some((a) => !a.done)); }
    if (externalOnly)        { result = result.filter((m) => m.has_external_participants); }
    result.sort((a, b) => {
      if (sortBy === 'oldest')  return new Date(a.date) - new Date(b.date);
      if (sortBy === 'longest') return b.duration_minutes - a.duration_minutes;
      return new Date(b.date) - new Date(a.date);
    });
    return result;
  }, [search, typeFilter, dateRange, hasActions, externalOnly, sortBy]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged      = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <motion.div initial="hidden" animate="show" variants={staggerSlow}>
      {/* KPIs */}
      <div className="grid-4" style={{ marginBottom: '20px' }}>
        {KPI_META.map((k, i) => (
          <motion.div key={i} variants={fadeUp}>
            <KPICard {...k} />
          </motion.div>
        ))}
      </div>

      <Charts />

      {/* Search */}
      <motion.div variants={fadeUp}>
        <div className="search-bar" style={{ marginBottom: '8px' }}>
          <Search size={16} />
          <input
            placeholder="Search meetings..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>

        {/* Filters */}
        <div className="filter-bar">
          {meetingTypes.map((t) => (
            <button
              key={t.value}
              className={`filter-pill ${typeFilter.includes(t.value) ? 'active' : ''}`}
              onClick={() => toggleType(t.value)}
              style={typeFilter.includes(t.value) ? { borderColor: t.color, color: t.color, boxShadow: `0 0 12px ${t.color}20` } : {}}
            >
              {t.label}
            </button>
          ))}

          <span style={{ width: 1, height: 20, background: 'var(--border-surface)', margin: '0 4px' }} />

          {['7d', '30d', '90d', 'all'].map((r) => (
            <button
              key={r}
              className={`filter-pill ${dateRange === r ? 'active' : ''}`}
              onClick={() => { setDateRange(r); setPage(1); }}
            >
              {r === 'all' ? 'All' : r}
            </button>
          ))}

          <span style={{ width: 1, height: 20, background: 'var(--border-surface)', margin: '0 4px' }} />

          <button className={`filter-pill ${hasActions ? 'active' : ''}`}   onClick={() => { setHasActions(!hasActions); setPage(1); }}>Has Action Items</button>
          <button className={`filter-pill ${externalOnly ? 'active' : ''}`} onClick={() => { setExternalOnly(!externalOnly); setPage(1); }}>
            <Globe size={12} /> External Only
          </button>

          <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ marginLeft: 'auto' }}>
            <option value="recent">Most Recent</option>
            <option value="oldest">Oldest First</option>
            <option value="longest">Longest Duration</option>
          </select>
        </div>
      </motion.div>

      {/* Meeting list */}
      {paged.map((meeting) => (
        <motion.div
          key={meeting.id}
          className="glass-card glass-card-lift meeting-card"
          variants={fadeUp}
          onClick={() => setExpandedId((prev) => (prev === meeting.id ? null : meeting.id))}
        >
          <div className="meeting-card-header">
            <Badge style={{ background: `${getMeetingTypeColor(meeting.type)}1a`, color: getMeetingTypeColor(meeting.type), boxShadow: `0 0 8px ${getMeetingTypeColor(meeting.type)}15` }}>
              {meeting.type}
            </Badge>
            <span className="meeting-title">{meeting.title}</span>
            <div className="meeting-meta">
              <span>{format(parseISO(meeting.date), 'MMM d, yyyy')}</span>
              <span>{meeting.duration_display}</span>
              {meeting.has_external_participants && <Globe size={14} color="var(--accent-amber)" />}
              {meeting.action_items?.filter((a) => !a.done).length > 0 && (
                <Badge color="amber" style={{ fontSize: '0.63rem' }}>
                  {meeting.action_items.filter((a) => !a.done).length} actions
                </Badge>
              )}
            </div>
            <div className="meeting-attendees">
              {meeting.attendees.slice(0, 3).map((name, j) => (
                <div key={j} className="meeting-avatar" style={{ background: getAvatarColor(name), color: '#fff' }} title={name}>
                  {getInitials(name)}
                </div>
              ))}
              {meeting.attendees.length > 3 && (
                <div className="meeting-avatar" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-secondary)' }}>
                  +{meeting.attendees.length - 3}
                </div>
              )}
            </div>
            {expandedId === meeting.id ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
          </div>

          <AnimatePresence>
            {expandedId === meeting.id && (
              <motion.div
                className="meeting-detail"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ overflow: 'hidden' }}
                onClick={(e) => e.stopPropagation()}
              >
                <h4>Summary</h4>
                <div className="meeting-summary-text" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(meeting.summary) }} />

                {meeting.action_items?.length > 0 && (
                  <>
                    <h4>Action Items</h4>
                    {meeting.action_items.map((action, j) => (
                      <div key={j} className={`action-item ${action.done ? 'done' : ''}`}>
                        <input type="checkbox" defaultChecked={action.done} />
                        <span>{action.task}</span>
                        <span style={{ marginLeft: 'auto', fontSize: '0.73rem', color: 'var(--text-muted)' }}>{action.assignee}</span>
                      </div>
                    ))}
                  </>
                )}

                <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={14} color="var(--accent-emerald)" /> AI Insights
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{meeting.ai_insights}</p>

                <h4>Attendees</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {meeting.attendees.map((name, j) => <Badge key={j} color="gray">{name}</Badge>)}
                </div>
                {meeting.external_domains?.length > 0 && (
                  <p style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                    External: {meeting.external_domains.join(', ')}
                  </p>
                )}

                <div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
                  <button className="btn"><ExternalLink size={14} /> Open Recording</button>
                  <button className="btn"><Share2 size={14} /> Share Link</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}

      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`page-btn ${page === i + 1 ? 'active' : ''}`}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {paged.length === 0 && (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          No meetings match your filters.
        </div>
      )}
    </motion.div>
  );
}
