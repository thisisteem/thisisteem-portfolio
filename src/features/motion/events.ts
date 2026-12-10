export const HOT_RELOAD_EVENT = "hot-reload";
export const RELOAD_WAVE_EVENT = "reload-wave";
export const DEBUG_PAINT_EVENT = "debug-paint-toggle";
export const REPLAY_HERO_EVENT = "replay-hero";
export const ANALYZER_PASS_EVENT = "analyzer-pass";
export const RELEASE_BURST_EVENT = "release-burst";

export function dispatchHotReload(detail?: { source: string }) {
  window.dispatchEvent(new CustomEvent(HOT_RELOAD_EVENT, { detail }));
}

export function dispatchReloadWave() {
  window.dispatchEvent(new Event(RELOAD_WAVE_EVENT));
}

export function dispatchDebugPaint(on: boolean) {
  window.dispatchEvent(new CustomEvent(DEBUG_PAINT_EVENT, { detail: { on } }));
}

export function dispatchReplayHero() {
  window.dispatchEvent(new Event(REPLAY_HERO_EVENT));
}

export function dispatchAnalyzerPass() {
  window.dispatchEvent(new Event(ANALYZER_PASS_EVENT));
}

export function dispatchReleaseBurst() {
  window.dispatchEvent(new Event(RELEASE_BURST_EVENT));
}
