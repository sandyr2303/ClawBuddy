import {
  LayoutDashboard, Bot, Columns3, ScrollText, Users, CalendarDays,
} from 'lucide-react';

/**
 * Single source of truth for sidebar navigation.
 * Each entry drives Sidebar, App tab routing, and TopBar breadcrumb.
 */
export const NAV_ITEMS = [
  { key: 'deck',     label: 'Command Deck', icon: LayoutDashboard, emoji: '📊' },
  { key: 'agents',   label: 'Agents',       icon: Bot,             emoji: '🤖' },
  { key: 'tasks',    label: 'Task Board',   icon: Columns3,        emoji: '📋' },
  { key: 'log',      label: 'AI Log',       icon: ScrollText,      emoji: '📝' },
  { key: 'council',  label: 'Council',      icon: Users,           emoji: '👥' },
  { key: 'meetings', label: 'Meetings',     icon: CalendarDays,    emoji: '📅' },
];

/** Quick lookup maps derived from NAV_ITEMS */
export const TAB_LABEL = Object.fromEntries(NAV_ITEMS.map((n) => [n.key, n.label]));
export const TAB_EMOJI = Object.fromEntries(NAV_ITEMS.map((n) => [n.key, n.emoji]));
