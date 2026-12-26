// Fond de carte choisi (vue satellite par défaut, ou vue plan), mémorisé sur l'appareil.
// Partagé entre le bouton de la carte et les réglages : un événement synchronise les cartes ouvertes.
export type BaseMap = 'satellite' | 'plan';
const KEY = 'dg.carte.fond';
const EVENT = 'dg-fond-carte';

export function getBaseMap(): BaseMap {
  try { return localStorage.getItem(KEY) === 'plan' ? 'plan' : 'satellite'; } catch { return 'satellite'; }
}

export function setBaseMap(b: BaseMap): void {
  try { localStorage.setItem(KEY, b); } catch { /* stockage indisponible : choix non mémorisé */ }
  window.dispatchEvent(new CustomEvent<BaseMap>(EVENT, { detail: b }));
}

export function onBaseMapChange(fn: (b: BaseMap) => void): () => void {
  const h = (e: Event) => fn((e as CustomEvent<BaseMap>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
