import { TAGS } from '$lib/data.js';

export const fmtDate = (iso, locale = 'en-US') => {
  const d = new Date(iso);
  return d.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
};

// Escapes a translation string, then turns **x** into <strong>x</strong>.
export const rich = (text) =>
  text
    .replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

export const tagById = (id) => TAGS.find((t) => t.id === id) || { id, label: id, color: '#888' };
