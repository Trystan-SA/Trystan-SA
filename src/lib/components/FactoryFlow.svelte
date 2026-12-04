<script>
  // The software factory as a production line, under the home hero. Tickets
  // come in from the sources (the product team, or hooks), go through five
  // stations and end ready to merge. Any station can send a ticket to a person
  // or send it back upstream; the ticket review sends a ticket that is too
  // vague back to the backlog.
  //
  // The simulation lives in lib/factoryLine.js; tickets never overlap because
  // it gives every place a single occupant. The line is horizontal, and
  // vertical when its container is narrower than VERTICAL_BELOW; either way
  // the stage is drawn at a fixed size and scaled to fit its container.
  // The drawing is decorative: screen readers get the caption instead.
  import { onMount } from 'svelte';
  import Icon from '$lib/components/Icon.svelte';

  // Brand marks (simple-icons, CC0) shown on the sources that come from a tool.
  const BACKLOG_LOGOS = [
    { name: 'Linear', color: '#5E6AD2', d: 'M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z' },
    { name: 'Notion', color: '#111318', d: 'M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z' },
    { name: 'Jira', color: '#0052CC', d: 'M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z' },
  ];
  const MEETING_LOGOS = [
    { name: 'Microsoft Teams', color: '#6264A7', d: 'M20.625 8.127q-.55 0-1.025-.205-.475-.205-.832-.563-.358-.357-.563-.832Q18 6.053 18 5.502q0-.54.205-1.02t.563-.837q.357-.358.832-.563.474-.205 1.025-.205.54 0 1.02.205t.837.563q.358.357.563.837.205.48.205 1.02 0 .55-.205 1.025-.205.475-.563.832-.357.358-.837.563-.48.205-1.02.205zm0-3.75q-.469 0-.797.328-.328.328-.328.797 0 .469.328.797.328.328.797.328.469 0 .797-.328.328-.328.328-.797 0-.469-.328-.797-.328-.328-.797-.328zM24 10.002v5.578q0 .774-.293 1.46-.293.685-.803 1.194-.51.51-1.195.803-.686.293-1.459.293-.445 0-.908-.105-.463-.106-.85-.329-.293.95-.855 1.729-.563.78-1.319 1.336-.756.557-1.67.861-.914.305-1.898.305-1.148 0-2.162-.398-1.014-.399-1.805-1.102-.79-.703-1.312-1.664t-.674-2.086h-5.8q-.411 0-.704-.293T0 16.881V6.873q0-.41.293-.703t.703-.293h8.59q-.34-.715-.34-1.5 0-.727.275-1.365.276-.639.75-1.114.475-.474 1.114-.75.638-.275 1.365-.275t1.365.275q.639.276 1.114.75.474.475.75 1.114.275.638.275 1.365t-.275 1.365q-.276.639-.75 1.113-.475.475-1.114.75-.638.276-1.365.276-.188 0-.375-.024-.188-.023-.375-.058v1.078h10.875q.469 0 .797.328.328.328.328.797zM12.75 2.373q-.41 0-.78.158-.368.158-.638.434-.27.275-.428.639-.158.363-.158.773 0 .41.158.78.159.368.428.638.27.27.639.428.369.158.779.158.41 0 .773-.158.364-.159.64-.428.274-.27.433-.639.158-.369.158-.779 0-.41-.158-.773-.159-.364-.434-.64-.275-.275-.639-.433-.363-.158-.773-.158zM6.937 9.814h2.25V7.94H2.814v1.875h2.25v6h1.875zm10.313 7.313v-6.75H12v6.504q0 .41-.293.703t-.703.293H8.309q.152.809.556 1.5.405.691.985 1.19.58.497 1.318.779.738.281 1.582.281.926 0 1.746-.352.82-.351 1.436-.966.615-.616.966-1.43.352-.815.352-1.752zm5.25-1.547v-5.203h-3.75v6.855q.305.305.691.452.387.146.809.146.469 0 .879-.176.41-.175.715-.48.304-.305.48-.715t.176-.879Z' },
    { name: 'Google Meet', color: '#00832D', d: 'M5.53 2.13 0 7.75h5.53zm.398 0v5.62h7.608v3.65l5.47-4.45c-.014-1.22.031-2.25-.025-3.46-.148-1.09-1.287-1.47-2.236-1.36zM23.1 4.32c-.802.295-1.358.995-2.047 1.49-2.506 2.05-4.982 4.12-7.468 6.19 3.025 2.59 6.04 5.18 9.065 7.76 1.218.671 1.428-.814 1.328-1.64v-13a.828.828 0 0 0-.877-.825zM.038 8.15v7.7h5.53v-7.7zm13.577 8.1H6.008v5.62c3.864-.006 7.737.011 11.58-.009 1.02-.07 1.618-1.12 1.468-2.07v-2.51l-5.47-4.68v3.65zm-13.577 0c.02 1.44-.041 2.88.033 4.31.162.948 1.158 1.43 2.047 1.31h3.464v-5.62z' },
  ];
  const SUPPORT_LOGOS = [
    { name: 'Intercom', color: '#286EFA', d: 'M21 0H3C1.343 0 0 1.343 0 3v18c0 1.658 1.343 3 3 3h18c1.658 0 3-1.342 3-3V3c0-1.657-1.342-3-3-3zm-5.801 4.399c0-.44.36-.8.802-.8.44 0 .8.36.8.8v10.688c0 .442-.36.801-.8.801-.443 0-.802-.359-.802-.801V4.399zM11.2 3.994c0-.44.357-.799.8-.799s.8.359.8.799v11.602c0 .44-.357.8-.8.8s-.8-.36-.8-.8V3.994zm-4 .405c0-.44.359-.8.799-.8.443 0 .802.36.802.8v10.688c0 .442-.36.801-.802.801-.44 0-.799-.359-.799-.801V4.399zM3.199 6c0-.442.36-.8.802-.8.44 0 .799.358.799.8v7.195c0 .441-.359.8-.799.8-.443 0-.802-.36-.802-.8V6zM20.52 18.202c-.123.105-3.086 2.593-8.52 2.593-5.433 0-8.397-2.486-8.521-2.593-.335-.288-.375-.792-.086-1.128.285-.334.79-.375 1.125-.09.047.041 2.693 2.211 7.481 2.211 4.848 0 7.456-2.186 7.479-2.207.334-.289.839-.25 1.128.086.289.336.25.84-.086 1.128zm.281-5.007c0 .441-.36.8-.801.8-.441 0-.801-.36-.801-.8V6c0-.442.361-.8.801-.8.441 0 .801.357.801.8v7.195z' },
    { name: 'PostHog', color: '#F54E00', d: 'M9.854 14.5 5 9.647.854 5.5A.5.5 0 0 0 0 5.854V8.44a.5.5 0 0 0 .146.353L5 13.647l.147.146L9.854 18.5l.146.147v-.049c.065.03.134.049.207.049h2.586a.5.5 0 0 0 .353-.854L9.854 14.5zm0-5-4-4a.487.487 0 0 0-.409-.144.515.515 0 0 0-.356.21.493.493 0 0 0-.089.288V8.44a.5.5 0 0 0 .147.353l9 9a.5.5 0 0 0 .853-.354v-2.585a.5.5 0 0 0-.146-.354l-5-5zm1-4a.5.5 0 0 0-.854.354V8.44a.5.5 0 0 0 .147.353l4 4a.5.5 0 0 0 .853-.354V9.854a.5.5 0 0 0-.146-.354l-4-4zm12.647 11.515a3.863 3.863 0 0 1-2.232-1.1l-4.708-4.707a.5.5 0 0 0-.854.354v6.585a.5.5 0 0 0 .5.5H23.5a.5.5 0 0 0 .5-.5v-.6c0-.276-.225-.497-.499-.532zm-5.394.032a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6zM.854 15.5a.5.5 0 0 0-.854.354v2.293a.5.5 0 0 0 .5.5h2.293c.222 0 .39-.135.462-.309a.493.493 0 0 0-.109-.545L.854 15.501zM5 14.647.854 10.5a.5.5 0 0 0-.854.353v2.586a.5.5 0 0 0 .146.353L4.854 18.5l.146.147h2.793a.5.5 0 0 0 .353-.854L5 14.647z' },
  ];
  // Which model works each station: Claude for the ticket and the code, a second
  // vendor on the review and the QA so the work is cross-checked.
  const AI_MARKS = {
    claude: { name: 'Claude', d: 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z' },
    gemini: { name: 'Gemini', d: 'M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81' },
    chatgpt: { name: 'ChatGPT', d: 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z' },
  };
  const STATION_AI = [['claude'], ['claude'], ['chatgpt', 'claude', 'gemini'], ['chatgpt']];
  const SOURCE_LOGOS = { backlog: BACKLOG_LOGOS, meeting: MEETING_LOGOS, support: SUPPORT_LOGOS };
  import { createFactory, layout, SOURCE_KEYS as SOURCES, GATE_H } from '$lib/factoryLine.js';

  let { copy } = $props();

  // Container width (px) under which the line turns vertical. Keep in step
  // with the container query on .pl-fit in app.css.
  const VERTICAL_BELOW = 700;
  const CHECK_ROW = 24;
  const r = (n) => Math.round(n * 10) / 10;

  // The geometry in use, and the simulation that runs on it.
  const wide = layout(false);
  let L = $state.raw(wide);
  let factory = createFactory(wide);
  // Dotted curves from each source to the rail, as SVG path data.
  const curves = $derived(
    SOURCES.map((key) => {
      const [a, b, c, d] = L.sourceCurve(key);
      return `M${a} C${b} ${c} ${d}`;
    })
  );

  // One plain snapshot per frame: the template only reads `frame`.
  function snapshot() {
    return {
      merged: factory.merged,
      chips: factory.chips.map((c) => ({
        source: c.ticket?.source,
        x: r(c.x - L.chip.w / 2),
        y: r(c.y - L.chip.h / 2),
        opacity: r(c.opacity),
        state: c.state,
        bar: r(c.bar)
      })),
      sources: Object.fromEntries(
        SOURCES.map((key) => {
          const s = factory.sources[key];
          return [key, { fill: r(100 * Math.max(s.load, s.pulse)), loading: s.load > 0, rot: r(s.rot), ring: r(7 * s.pulse) }];
        })
      ),
      humans: factory.humans.map((h) => {
        const done = h.mode === 'done' || (h.mode !== 'think' && h.mode !== 'in');
        return { a: r(h.a), dy: r((1 - h.a) * -22), s: r(0.7 + 0.3 * h.a), rot: r(h.rot), thinking: h.mode === 'think', done, mode: h.mode === 'think' ? 'think' : done ? 'done' : 'arrive' };
      }),
      checks: Object.entries(factory.checks).map(([station, group]) => ({
        station: Number(station),
        steps: group.map((check) => ({ state: check.state, a: r(check.a), y: r(check.slot * CHECK_ROW) }))
      })),
      working: [...factory.working],
      author: { a: r(factory.author.a), dy: r((1 - factory.author.a) * -14), writing: factory.author.writing, rot: r(factory.author.rot) },
      // The reason follows the ticket on its way back.
      note: { a: r(factory.note.a), key: factory.note.key, ...L.note(r(factory.note.chip?.x ?? 0), r(factory.note.chip?.y ?? 0)) }
    };
  }

  let frame = $state.raw(snapshot());
  let scale = $state(1);
  // False until the stage has been fitted to its container once.
  let fitted = $state(false);
  let scroller;

  onMount(() => {
    const fit = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      const vertical = width < VERTICAL_BELOW;
      if (vertical !== L.vertical) {
        L = layout(vertical);
        factory = createFactory(L);
        frame = snapshot();
      }
      // The vertical stage is narrow: let it grow a little on mid-size screens.
      scale = Math.min(vertical ? 1.2 : 1, width / L.stage.w);
      fitted = true;
    });
    fit.observe(scroller);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => fit.disconnect();

    let raf = 0;
    let last = 0;
    const tick = (now) => {
      factory.advance(Math.min(48, now - (last || now)));
      last = now;
      frame = snapshot();
      raf = requestAnimationFrame(tick);
    };
    const play = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Only animate while the figure is on screen.
    const view = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : stop()), { threshold: 0.1 });
    view.observe(scroller);

    return () => {
      stop();
      view.disconnect();
      fit.disconnect();
    };
  });
</script>

<figure class="pl" class:is-vertical={L.vertical}>
  <figcaption class="sr-only">{copy.label}</figcaption>

  <div class="pl-scroll" bind:this={scroller} aria-hidden="true">
    <div class="pl-fit" class:is-fitted={fitted} style={fitted ? `width: ${L.stage.w * scale}px; height: ${L.stage.h * scale}px; aspect-ratio: auto` : ''}>
      <div class="pl-stage" style="width: {L.stage.w}px; height: {L.stage.h}px; transform: scale({scale}); --chip-w: {L.chip.w}px">
        <!-- Rail, and the dotted curves that bring the sources to the first station -->
        <span class="pl-wire" style="left: {L.wire.left}px; top: {L.wire.top}px; width: {L.wire.width}px; height: {L.wire.height}px"></span>
        <svg class="pl-curves" width={L.stage.w} height={L.stage.h} viewBox="0 0 {L.stage.w} {L.stage.h}">
          {#each curves as d (d)}<path {d} />{/each}
        </svg>

        <!-- Sources -->
        <span class="pl-author" class:is-done={!frame.author.writing} style="top: {L.authorTop}px; opacity: {frame.author.a}; transform: translateY({frame.author.dy}px)">
          <span class="pl-author-ring" style="opacity: {frame.author.writing ? 1 : 0}; transform: rotate({frame.author.rot}deg)"></span>
          <span class="pl-author-face">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
          </span>
          <span class="pl-author-role">{copy.author.role}</span>
          <span class="pl-author-mode">{frame.author.writing ? copy.author.write : copy.author.done}</span>
        </span>
        {#each SOURCES as key (key)}
          {@const s = frame.sources[key]}
          <span class="pl-source" class:is-human={key === 'you'} style="top: {L.sourceY[key] - 15}px; width: {L.sourceW}px; --ring: {s.ring}px">
            <span class="pl-source-fill" style="width: {s.fill}%"></span>
            {#if key === 'sentry'}
              <span class="pl-source-hook pl-source-logos">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="Sentry"><path d="M13.91 2.505c-.873-1.448-2.972-1.448-3.844 0L6.904 7.92a15.478 15.478 0 0 1 8.53 12.811h-2.221A13.301 13.301 0 0 0 5.784 9.814l-2.926 5.06a7.65 7.65 0 0 1 4.435 5.848H2.194a.365.365 0 0 1-.298-.534l1.413-2.402a5.16 5.16 0 0 0-1.614-.913L.296 19.275a2.182 2.182 0 0 0 .812 2.999 2.24 2.24 0 0 0 1.086.288h6.983a9.322 9.322 0 0 0-3.845-8.318l1.11-1.922a11.47 11.47 0 0 1 4.95 10.24h5.915a17.242 17.242 0 0 0-7.885-15.28l2.244-3.845a.37.37 0 0 1 .504-.13c.255.14 9.75 16.708 9.928 16.9a.365.365 0 0 1-.327.543h-2.287c.029.612.029 1.223 0 1.831h2.297a2.206 2.206 0 0 0 1.922-3.31z" /></svg>
              </span>
            {:else if SOURCE_LOGOS[key]}
              <span class="pl-source-hook pl-source-logos">
                {#each SOURCE_LOGOS[key] as logo (logo.name)}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label={logo.name}><path d={logo.d} /></svg>
                {/each}
              </span>
            {:else if key !== 'you'}
              <span class="pl-source-hook"><Icon name="hook" size={14} stroke={1.8} /></span>
            {/if}
            <span class="pl-source-name">{copy.sources[key].name}</span>
            <span class="pl-spin" style="opacity: {s.loading ? 1 : 0}; transform: rotate({s.rot}deg)"></span>
          </span>
        {/each}

        <!-- Stations -->
        {#each copy.stations as station, i (station.name)}
          {@const at = L.stations[i]}
          <span class="pl-gate" class:is-last={i === 4} style="left: {at.x - at.w / 2}px; top: {at.y - GATE_H / 2}px; width: {at.w}px">
            <b>{station.name}</b>
            <span class="pl-gate-foot" class:is-working={frame.working[i]}>
              {#if i < 4}
                <!-- The agent of the station: it thinks while a ticket is being worked on -->
                {#each STATION_AI[i] as ai (ai)}
                  <svg class="pl-robot" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label={AI_MARKS[ai].name}><path d={AI_MARKS[ai].d} /></svg>
                {/each}
                <span class="pl-think"><i></i><i></i><i></i></span>
              {/if}
              {#if station.sub}<span class="pl-gate-sub">{station.sub}</span>{/if}
            </span>
          </span>
        {/each}
        <span class="pl-merge" style="left: {L.exit.x - 18}px; top: {L.exit.y - 18}px"><Icon name="check" size={16} stroke={2.6} /></span>

        <!-- What only shows while it happens -->
        {#each frame.checks as group (group.station)}
          {@const at = L.checks(group.station)}
          <ul class="pl-checks" class:is-single={group.steps.length === 1} style="left: {at.left}px; top: {at.top}px">
            {#each group.steps as check, i (i)}
              <li class="is-{check.state}" style="opacity: {check.a}; transform: translateY({check.y}px)">
                <span class="pl-check"></span>{copy.checks[group.station][i]}
              </li>
            {/each}
          </ul>
        {/each}
        <span class="pl-note" class:is-fail={frame.note.key === 'backlog'} style="left: {frame.note.left}px; top: {frame.note.top}px; opacity: {frame.note.a}">
          {frame.note.key ? copy.notes[frame.note.key] : ''}
        </span>
        {#each frame.humans as h, i (i)}
          {@const at = L.humanBadge(i)}
          <span class="pl-human" class:is-done={h.done} style="left: {at.left}px; top: {at.top}px; opacity: {h.a}; transform: translateY({h.dy}px)">
            <span class="pl-human-role">{copy.roles[i]}</span>
            <span class="pl-human-mode">{copy.human[h.mode]}</span>
            <span class="pl-human-ring" style="opacity: {h.thinking ? 1 : 0}; transform: rotate({h.rot}deg)"></span>
            <span class="pl-human-face" style="transform: scale({h.s})">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                {#if i === 0}
                  <path d="M12 14.5l-1.4 2.2 1.4 3 1.4-3z" />
                {:else if i === 1}
                  <path d="M7.4 8.6V8a4.6 4.6 0 0 1 9.2 0v.6" /><rect x="5.8" y="8" width="2" height="3.6" rx="1" /><rect x="16.2" y="8" width="2" height="3.6" rx="1" />
                {:else if i === 2}
                  <circle cx="10.2" cy="8" r="1.4" /><circle cx="13.8" cy="8" r="1.4" /><path d="M11.6 8h.8" />
                {:else if i === 3}
                  <circle cx="12" cy="2.6" r="1.5" />
                {:else}
                  <circle cx="19" cy="6" r="2.4" /><path d="M20.8 7.8 22.6 9.6" />
                {/if}
              </svg>
            </span>
          </span>
        {/each}

        <!-- Tickets -->
        {#each frame.chips as chip, i (i)}
          <span class="pl-chip is-{chip.state}" style="opacity: {chip.opacity}; transform: translate({chip.x}px, {chip.y}px)">
            {chip.source ? copy.sources[chip.source].tag : ''}
            <span class="pl-chip-bar" style="width: {chip.bar}px"></span>
          </span>
        {/each}
      </div>
    </div>
  </div>
</figure>
