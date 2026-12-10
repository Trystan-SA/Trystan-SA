<script>
  // Rewriting a legacy file, on the home page: a code window where the old PHP
  // is replaced line by line by TypeScript, then the same tests pass on both
  // versions. Decorative: screen readers get the caption instead.
  import { cycle } from '$lib/cycle.js';

  let { copy } = $props();

  // Illustrative code: the same in every language.
  const OLD = `function total($id) {
  global $db;
  $r = $db->query("SELECT * FROM
    lines WHERE inv=" . $id);
  $t = 0;
  foreach ($r as $l) {
    if ($l['type'] != 3)
      $t += $l['p'] * $l['q'] * 1.2;
  }
  return $t;
}`;
  const NEW = `const VAT = 1.2;

export function total(
  lines: InvoiceLine[],
): number {
  const net = lines
    .filter((l) => !l.isGift)
    .reduce((sum, l) =>
      sum + l.price * l.qty, 0);
  return net * VAT;
}`;

  // 1 to 4 rewrite a quarter of the file each, 5 to 7 pass one test each on the
  // new code, 8 is the dev team's validation. Drawn at 8 until the cycle starts,
  // and for good with reduced motion.
  let step = $state(8);
  let node;
  const done = $derived(Math.min(step, 4) * 25);

  $effect(() => cycle(node, { steps: 8, ms: 800, hold: 5 }, (n) => (step = n)));
</script>

<figure class="uc-fig lg">
  <figcaption class="sr-only">{copy.label}</figcaption>
  <div bind:this={node} aria-hidden="true" style="--done: {done}%">
    <div class="lg-bar">
      <span>billing</span>
      <span class="lg-lang"><b class:is-off={done === 100}>PHP</b> → <b class:is-off={done === 0}>TypeScript</b></span>
    </div>
    <div class="lg-code">
      <pre class="lg-old">{OLD}</pre>
      <pre class="lg-new">{NEW}</pre>
      <span class="lg-scan" class:is-on={step >= 1 && step <= 4}></span>
    </div>
    <table class="lg-tests">
      <thead>
        <tr><th>{copy.testsTitle}</th><th>PHP</th><th>TS</th></tr>
      </thead>
      <tbody>
        {#each copy.tests as name, i (name)}
          <tr><td>{name}</td><td class="is-ok">✓</td><td class:is-ok={step >= 5 + i}>{step >= 5 + i ? '✓' : '·'}</td></tr>
        {/each}
      </tbody>
    </table>
    <p class="lg-foot" class:is-ok={step >= 8}>{step >= 8 ? copy.validated : copy.validate}</p>
  </div>
</figure>
