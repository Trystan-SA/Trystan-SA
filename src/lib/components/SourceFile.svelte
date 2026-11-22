<script>
  import { t } from '$lib/i18n.js';
  import Icon from './Icon.svelte';

  // A markdown file shown verbatim, with line numbers and light highlighting
  // (frontmatter keys, headings), plus a button that copies the whole file.
  let { path, text } = $props();
  let copied = $state(false);

  const rows = $derived.by(() => {
    const lines = text.replace(/\n$/, '').split('\n');
    let inFrontmatter = lines[0] === '---';
    return lines.map((line, i) => {
      if (inFrontmatter && line === '---') {
        if (i > 0) inFrontmatter = false;
        return { cls: 'md-rule', text: line };
      }
      if (inFrontmatter) {
        const m = line.match(/^([A-Za-z0-9_-]+:)(.*)$/);
        if (m) return { key: m[1], rest: m[2] };
      }
      if (/^#{1,6} /.test(line)) return { cls: 'md-heading', text: line };
      return { text: line };
    });
  });

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      // Clipboard blocked: the text is still selectable below.
    }
  }
</script>

<div class="viewer">
  <div class="viewer-head">
    <span class="viewer-path"><Icon name="file" size={14} stroke={1.8} />{path}<span>· {$t.skills.lines(rows.length)}</span></span>
    <button type="button" class="viewer-copy" onclick={copy} aria-live="polite">{copied ? $t.skills.copied : $t.skills.copy}</button>
  </div>
  <div class="viewer-body">
    <pre class="viewer-gutter" aria-hidden="true">{rows.map((_, i) => i + 1).join('\n')}</pre>
    <pre class="viewer-code">{#each rows as r, i (i)}{#if r.key}<span class="md-key">{r.key}</span>{r.rest}{:else if r.cls}<span class={r.cls}>{r.text}</span>{:else}{r.text}{/if}{i < rows.length - 1 ? '\n' : ''}{/each}</pre>
  </div>
</div>
