import { siIbm, siAccenture, siTata } from "simple-icons"
import type { Logo } from "@/components/ui/logo-marquee"

const FILL = "#cfd6d6"
// Brand mark (where the simple-icons package has one) followed by the name in plain type.
function lockup(alt: string, path?: string): Logo {
  const x = path ? 34 : 0
  const w = x + Math.ceil(alt.length * 12.2) + 2
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="28" viewBox="0 0 ${w} 28" fill="${FILL}">` +
    (path ? `<path transform="translate(0 2)" d="${path}"/>` : "") +
    `<text x="${x}" y="21" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="20" textLength="${w - x - 2}" lengthAdjust="spacingAndGlyphs">${alt.replace("&", "&amp;")}</text></svg>`
  return { alt, src: "data:image/svg+xml," + encodeURIComponent(svg) }
}

// To use an official logo file instead, replace an entry with { alt, src: importedFile }.
export const LOGOS: Logo[] = [
  lockup("IBM SkillsBuild", siIbm.path),
  lockup("Accenture", siAccenture.path),
  lockup("JPMorgan Chase"),
  lockup("Forage"),
  lockup("Pod.ai"),
  lockup("Tata Crucible", siTata.path),
]
