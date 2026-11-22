// Explications données une seule fois (bulles d'Hexa, règles d'un mode) : on retient ce qui a déjà été montré.
const KEY = "hexa.tips";

function read(): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch { return new Set(); }
}

export function tipSeen(id: string): boolean {
  return read().has(id);
}

export function markTip(id: string) {
  const s = read();
  if (s.has(id)) return;
  s.add(id);
  try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch { /* navigation privée */ }
}
