<script lang="ts">
  // « Comment on joue ? » : un carrousel court (2 à 5 cartes), à la demande ou à la première entrée dans un mode.
  // On avance au bouton, aux flèches du clavier ou en glissant du doigt ; Échap ou ✕ ferme.
  import { DUEL_HP } from "@hexa/game";
  import type { Slide } from "../howto.ts";
  import Mascot from "./Mascot.svelte";
  import Stars from "./Stars.svelte";
  import Vignette from "./Vignette.svelte";
  import Icon from "./Icon.svelte";

  let { slides, title = "Comment on joue ?", onclose }: { slides: Slide[]; title?: string; onclose: () => void } = $props();

  let i = $state(0);
  const s = $derived(slides[Math.min(i, slides.length - 1)]);
  const last = $derived(i >= slides.length - 1);
  const go = (k: number) => (i = Math.max(0, Math.min(slides.length - 1, k)));
  const next = () => (last ? onclose() : go(i + 1));

  let main: HTMLButtonElement | undefined = $state();
  $effect(() => { main?.focus(); });

  function onkey(e: KeyboardEvent) {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); onclose(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
  }
  // Glisser du doigt (ou de la souris) vers la gauche ou la droite.
  let x0: number | null = null;
  const down = (e: PointerEvent) => (x0 = e.clientX);
  function up(e: PointerEvent) {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
  }
</script>

<svelte:window onkeydowncapture={onkey} />

<div class="veil" role="presentation" onclick={(e) => { if (e.target === e.currentTarget) onclose(); }}>
  <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="ht-t" aria-roledescription="carrousel">
    <header>
      <span class="k">{title}</span>
      <button class="x" onclick={onclose} aria-label="Fermer"><Icon name="cross" size={16} /></button>
    </header>

    <div class="slide" onpointerdown={down} onpointerup={up} onpointercancel={() => (x0 = null)} role="group" aria-roledescription="carte" aria-label="{i + 1} sur {slides.length}">
      {#key i}
        <div class="in">
          <div class="art" aria-hidden="true">
            {#if s.visual === "turn"}
              <div class="turn">
                <b class="dn">Finistère</b>
                <div class="asks"><span class="chip"><Icon name="pin" size={14} /> sur la carte</span><span class="chip">29</span><span class="chip">Quimper</span></div>
              </div>
            {:else if s.visual === "medals"}
              <div class="medals">
                <Stars n={3} size={30} animate />
                <div class="vgs"><Vignette code="29" tier={1} size="s" /><Vignette code="29" tier={2} size="s" /><Vignette code="29" tier={3} size="s" /></div>
              </div>
            {:else if s.visual === "continue"}
              <div class="cont"><span class="fake">Continuer <Icon name="play" size={16} /></span><span class="fade"><Stars n={2} size={20} /> <small>pâlit</small></span></div>
            {:else if s.visual === "daily"}
              <div class="daily">
                <span class="pill">Défi n° 42</span>
                <div class="grid">{#each [1, 1, 0.5, 1, 0, 1, 1, 0.5, 1, 1] as v, k (k)}<i class:ok={v === 1} class:mid={v === 0.5}></i>{/each}</div>
              </div>
            {:else if s.visual === "friends"}
              <div class="friends"><span class="pill pink">Duel</span><span class="pill green">En équipe</span><span class="pill blue">Soirée</span></div>
            {:else if s.visual === "levels"}
              <div class="seg"><button tabindex="-1">Découverte</button><button tabindex="-1" class="on">Confirmé</button><button tabindex="-1">Expert</button></div>
            {:else if s.visual === "hp"}
              <div class="hp">
                <div><b>Toi</b><span class="bar"><i style="width:82%"></i></span><small class="tabnum">{Math.round(DUEL_HP * 0.82)} PV</small></div>
                <div><b>Inès</b><span class="bar low"><i style="width:30%"></i></span><small class="tabnum">{Math.round(DUEL_HP * 0.3)} PV</small></div>
              </div>
            {:else if s.visual === "lives"}
              <div class="hearts"><span>♥</span><span>♥</span><span class="lost">♥</span></div>
            {:else if s.visual === "stage"}
              <div class="screen"><span class="riso" data-t="ABCD">ABCD</span></div>
            {:else if s.visual === "royale"}
              <div class="royale">{#each ["A", "B", "C", "D", "E", "F"] as a, k (a)}<span class="av" class:out={k >= 4}>{a}</span>{/each}</div>
            {/if}
          </div>
          <div class="txt">
            <div class="ttl"><Mascot mood={s.mood ?? "happy"} size={44} /><h2 id="ht-t">{s.title}</h2></div>
            <p>{s.text}</p>
          </div>
        </div>
      {/key}
    </div>

    <div class="dots" role="tablist" aria-label="Cartes">
      {#each slides as sl, k (k)}<button role="tab" aria-selected={k === i} aria-label="{k + 1} : {sl.title}" class:on={k === i} onclick={() => go(k)}></button>{/each}
    </div>
    <div class="acts">
      {#if i > 0}<button class="btn white" onclick={() => go(i - 1)} aria-label="Précédent">←</button>{/if}
      <button class="btn blue big" bind:this={main} onclick={next}>{last ? "C'est parti !" : "Suivant"}</button>
    </div>
  </div>
</div>

<style>
  .veil { position: fixed; inset: 0; background: rgba(28, 26, 55, .45); display: grid; place-items: center; z-index: 70; padding: 16px; animation: fade .15s; }
  .sheet { background: #fff; border-radius: 28px; padding: 16px 20px calc(18px + env(safe-area-inset-bottom)); width: min(460px, 100%); max-height: calc(100dvh - 32px); overflow-y: auto; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 6px 0 var(--line); animation: pop-in .25s cubic-bezier(.2, 1.4, .4, 1); }
  header { display: flex; align-items: center; justify-content: space-between; }
  .x { border: 0; background: var(--bg); width: 34px; height: 34px; border-radius: 999px; display: grid; place-items: center; cursor: pointer; color: var(--ink); }
  .slide { touch-action: pan-y; user-select: none; }
  .in { display: flex; flex-direction: column; gap: 14px; animation: slide-in .22s ease-out; }
  .art { height: 132px; border-radius: 20px; background: var(--bg); display: grid; place-items: center; padding: 12px; overflow: hidden; }
  .txt { display: flex; flex-direction: column; gap: 8px; min-height: 150px; }
  .ttl { display: flex; align-items: center; gap: 10px; }
  h2 { font-size: 22px; font-weight: 900; line-height: 1.1; }
  .txt p { font-weight: 600; color: var(--ink); line-height: 1.45; }
  .dots { display: flex; justify-content: center; gap: 6px; }
  .dots button { width: 9px; height: 9px; padding: 0; border: 0; border-radius: 999px; background: var(--line); cursor: pointer; transition: width .2s, background .2s; }
  .dots button.on { width: 26px; background: var(--ink); }
  .acts { display: flex; gap: 10px; }
  .acts .big { flex: 1; }
  .acts .white { --cd: var(--line); --c: var(--bg); font-size: 22px; padding-inline: 20px; }

  /* Illustrations */
  .turn { display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .dn { font-size: 26px; font-weight: 900; text-transform: uppercase; }
  .asks { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; }
  .asks .chip { box-shadow: 0 3px 0 var(--line); }
  .medals { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .vgs { display: flex; gap: 10px; }
  .cont { display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .fake { display: inline-flex; align-items: center; gap: 8px; background: var(--yellow); box-shadow: 0 4px 0 var(--yellow-d); border-radius: 16px; padding: 10px 22px; font-weight: 900; font-size: 20px; }
  .fade { display: inline-flex; align-items: center; gap: 6px; opacity: .8; }
  .fade :global(.on path) { fill: #ffe98f; }
  .fade small { font-weight: 800; color: var(--pink-d); }
  .pill { font-weight: 900; padding: 7px 14px; border-radius: 999px; background: var(--ink); color: #fff; }
  .pill.pink { background: var(--pink); box-shadow: 0 3px 0 var(--pink-d); }
  .pill.green { background: var(--green); box-shadow: 0 3px 0 var(--green-d); }
  .pill.blue { background: var(--blue); box-shadow: 0 3px 0 var(--blue-d); }
  .daily { display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .daily .pill { background: var(--pink); box-shadow: 0 3px 0 var(--pink-d); }
  .grid { display: grid; grid-template-columns: repeat(5, 22px); gap: 5px; }
  .grid i { height: 22px; border-radius: 6px; background: var(--tint-ko); }
  .grid i.ok { background: var(--ok); }
  .grid i.mid { background: var(--yellow); }
  .friends { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
  .seg button { padding: 8px 12px; font-size: 14px; pointer-events: none; }
  .hp { width: 100%; max-width: 280px; display: flex; flex-direction: column; gap: 10px; }
  .hp div { display: grid; grid-template-columns: 44px 1fr 62px; align-items: center; gap: 8px; font-weight: 800; }
  .hp small { text-align: right; font-weight: 800; }
  .hp .bar.low > i { background: var(--pink); }
  .hearts { display: flex; gap: 8px; font-size: 44px; color: var(--pink); line-height: 1; }
  .hearts .lost { color: var(--line); }
  .screen { width: 180px; height: 104px; border-radius: 12px; background: var(--ink); display: grid; place-items: center; box-shadow: 0 6px 0 #000; }
  .screen .riso { font-size: 40px; color: #fff; }
  .royale { display: flex; gap: 6px; }
  .av { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-weight: 900; background: var(--blue); color: #fff; }
  .av.out { background: var(--line); color: var(--soft); text-decoration: line-through; }
  @keyframes fade { from { opacity: 0; } }
  @keyframes slide-in { from { opacity: 0; transform: translateX(14px); } }
</style>
