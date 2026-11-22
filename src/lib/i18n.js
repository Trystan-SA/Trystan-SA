import { readable } from 'svelte/store';
import en from './translations/en.js';

// The site is English-only. Copy lives in translations/en.js and is exposed as
// a store so templates read it as `$t.section.key`.
export const t = readable(en);
