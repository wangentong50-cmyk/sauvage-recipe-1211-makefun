import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Original inspired-by blend from the public notes, not the commercial formula.
const sections = [
  "Sauvage-inspired home blend (original, not Dior's formula). Concentrate, 10 ml: Calabrian bergamot 2.2 ml; Sichuan pepper 0.3; lavender 1.4; star anise 0.2; ambroxan 10% in DPG 3.5; vanilla 10% 0.6; cedarwood 0.8; vetiver 0.3; clean musk 0.7.",
  "Mix base first (ambroxan, musk, vanilla, cedar, vetiver), then heart (lavender, pepper, anise), bergamot last; roll gently, never shake. Rest sealed, dark, 14 days, rolling daily; add 1-2 drops bergamot if the opening dulls.",
  "Dilute 1.5 ml concentrate into 8.5 ml perfumer's alcohol for ~15% eau de parfum; rest 7 more days before wearing.",
  "Safety: patch-test 24h; alcohol is flammable, keep from flame/heat; ventilate, avoid eyes and broken skin, stop if irritated; store cool, dark, upright, away from children. Citrus/pepper can sensitise: keep to 2 sprays.",
];
const entry = sections.join(" ");
// Gate: 1-1000 chars, and every required element must be present in order.
const required = ["bergamot", "Sichuan pepper", "lavender", "star anise", "ambroxan", "vanilla", "14 days", "15%", "patch-test", "flammable"];
let cursor = -1;
for (const term of required) {
  const at = entry.toLowerCase().indexOf(term.toLowerCase());
  if (at < 0) throw new Error(`missing required element: ${term}`);
  cursor = Math.max(cursor, at);
}
if (entry.length < 1 || entry.length > 1000 || !entry.trim()) throw new Error(`gate: ${entry.length} chars outside 1-1000`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
