<script>
  // One change followed end to end, on the home page: a request in plain
  // words, the factory's checks, the result on a preview, then staging, where a
  // developer checks it before production. Decorative: screen readers get the caption instead.
  import Icon from '$lib/components/Icon.svelte';
  import { cycle } from '$lib/cycle.js';

  let { copy } = $props();

  // Illustrative code of the new button, the same in every language.
  const CODE = `function ExportButton() {
  const rows = useReports();

  function download() {
    const csv = toCsv(rows);
    saveFile(csv, 'reports');
  }

  return (
    <Button onClick={download}>
      Export
    </Button>
  );
}`;

  // The clock first types the request, one character per tick, then moves one
  // step every STEP ticks: 1 to 4 run one node each (ticket spec, code, AI
  // review, tests), 5 turns the preview green, 6 is the approval, 7 the
  // developer's check on staging and 8 production.
  const STEP = 20;
  const LAST = 8;
  // `null` until the cycle starts, and for good with reduced motion: the
  // request is then fully written and the figure drawn at step 7.
  let tick = $state(null);
  let node;
  const length = $derived(copy.request.length);
  const typed = $derived(tick === null ? length : Math.min(tick, length));
  const step = $derived(tick === null ? 7 : Math.max(0, Math.floor((tick - length) / STEP)));
  const stateOf = (i) => (step > i + 1 ? 'ok' : step === i + 1 ? 'run' : 'todo');
  // The preview follows the checks: coding builds the button, the AI review
  // turns Approve green, and passing tests turn the whole page green.
  const passed = $derived(step >= 5);
  const approved = $derived(step >= 6);
  const running = $derived(step >= 1 && step <= 4);
  // Where the ticket sits on the factory line: above the first node, on one of
  // the four, then past the last one.
  const node_at = $derived(Math.min(step, 5) - 1);
  // Staging, the developer's check, production.
  const releaseOf = (i) => (step >= [7, 8, 8][i] ? 'ok' : step === [6, 7, 8][i] ? 'run' : 'todo');

  // An effect, not onMount: the request changes length with the language.
  $effect(() => cycle(node, { steps: length + LAST * STEP, ms: 55, hold: 4 * STEP }, (n) => (tick = n)));
</script>

<figure class="uc-fig">
  <figcaption class="sr-only">{copy.label}</figcaption>
  <div bind:this={node} aria-hidden="true">
    <div class="lf">
      <div class="lf-col">
        <span class="uc-cap">{copy.requestTitle}</span>
        <div class="lf-doc">
          <span class="lf-who">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
            {copy.by}
          </span>
          <!-- The text still to be typed stays in place, hidden, so the box never moves. -->
          <p>{copy.request.slice(0, typed)}{#if typed < length}<span class="lf-caret"></span>{/if}<span class="lf-rest">{copy.request.slice(typed)}</span></p>
        </div>
      </div>
      <span class="lf-arrow"><Icon name="arrow" size={18} stroke={2} /></span>
      <div class="lf-col">
        <span class="uc-cap">{copy.factory}</span>
        <div class="lf-line">
          <ul class="lf-checks" class:is-running={running}>
            {#each copy.checks as name, i (name)}
              <li class="is-{stateOf(i)}"><span class="pl-check"></span>{name}</li>
            {/each}
            <li class="lf-ticket" class:is-on={running} style="--at: {node_at}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 3H6v18h12V7z" /><path d="M9 12h6M9 16h4" />
              </svg>
            </li>
          </ul>
        </div>
      </div>
      <span class="lf-arrow"><Icon name="arrow" size={18} stroke={2} /></span>
      <div class="lf-col">
        <span class="uc-cap">{copy.preview}</span>
        <div class="lf-app" class:is-passed={passed}>
          <div class="lf-app-bar"><i></i><i></i><i></i></div>
          <div class="lf-app-body">
            <div class="lf-app-head">
              <b>{copy.page}</b>
              <span class="lf-target">
                <span class="lf-new" class:is-building={step === 2} class:is-on={step >= 3}>{copy.button}</span>
                <!-- During the tests, the AI clicks the button it has just coded. -->
                {#if step === 4}
                  <span class="lf-click"></span>
                  <span class="lf-cursor">
                    <svg width="18" height="18" viewBox="0 0 24 24" stroke-width="1.6" stroke-linejoin="round"><path d="M4 3l16 7.5-7 2-2.5 7.5z" /></svg>
                    <b>✦ AI</b>
                  </span>
                {/if}
              </span>
            </div>
            <i></i><i></i><i></i><i></i>
          </div>
          <!-- During the AI review, the code shows behind the page and is scanned. -->
          <div class="lf-review" class:is-on={step === 3}>
            <pre>{CODE}</pre>
            {#if step === 3}<span></span>{/if}
          </div>
        </div>
        <span class="lf-approve" class:is-on={step >= 3}>{approved ? copy.approved : copy.approve}</span>
      </div>
    </div>
    <ol class="lf-release">
      {#each copy.release as name, i (name)}
        {#if i}<li class="lf-arrow"><Icon name="arrow" size={18} stroke={2} /></li>{/if}
        <li class="is-{releaseOf(i)}"><span class="pl-check"></span>{name}</li>
      {/each}
    </ol>
  </div>
</figure>
