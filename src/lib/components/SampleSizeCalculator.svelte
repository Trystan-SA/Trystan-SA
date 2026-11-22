<script>
  import { t } from '$lib/i18n.js';

  // The ab-test-design skill's rule of thumb for conversion metrics:
  // n per variant ≈ 16 · p(1 − p) / δ², with δ the absolute difference.
  // The bundled sample_size.py stays the exact version.
  let baselinePct = $state(12);
  let mdePct = $state(10);
  let daily = $state(3000);

  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const p = $derived(baselinePct / 100);
  const delta = $derived(p * (mdePct / 100));
  const perVariant = $derived(Math.ceil((16 * p * (1 - p)) / (delta * delta)));
  const total = $derived(perVariant * 2);
  const weeks = $derived(Math.max(1, Math.ceil(total / daily / 7)));
  const tooLong = $derived(weeks > 8);
</script>

<div class="calc">
  <div class="calc-head">
    <p class="calc-title">{$t.skills.calc.title}</p>
    <span class="calc-formula">n ≈ 16 · p(1 − p) / δ²</span>
  </div>
  <div class="calc-body">
    <div class="calc-inputs">
      <div class="calc-field">
        <label for="calc-baseline"><span>{$t.skills.calc.baseline}</span><output for="calc-baseline">{baselinePct} %</output></label>
        <input id="calc-baseline" type="range" min="1" max="50" step="1" bind:value={baselinePct} />
      </div>
      <div class="calc-field">
        <label for="calc-mde"><span>{$t.skills.calc.mde}</span><output for="calc-mde">+{mdePct} %</output></label>
        <input id="calc-mde" type="range" min="2" max="50" step="1" bind:value={mdePct} />
      </div>
      <div class="calc-field">
        <label for="calc-daily"><span>{$t.skills.calc.daily}</span><output for="calc-daily">{fmt(daily)}</output></label>
        <input id="calc-daily" type="range" min="200" max="20000" step="100" bind:value={daily} />
      </div>
    </div>
    <dl class="calc-results" aria-live="polite">
      <div class="calc-result"><dt>{$t.skills.calc.perVariant}</dt><dd>{fmt(perVariant)}</dd></div>
      <div class="calc-result"><dt>{$t.skills.calc.total}</dt><dd>{fmt(total)}</dd></div>
      <div class="calc-result is-wide">
        <dt>{$t.skills.calc.duration}</dt>
        <dd class={tooLong ? 'is-long' : 'is-ok'}>{$t.skills.calc.weeks(weeks)}</dd>
      </div>
    </dl>
  </div>
  <p class="calc-verdict">{tooLong ? $t.skills.calc.tooLong : $t.skills.calc.ok}</p>
</div>
