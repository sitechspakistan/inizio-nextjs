import Link from "next/link";
import { PATCH_STYLES } from "@/data/patchStyles";
import { PATCHES_HREF } from "@/data/patchMenu";

const inGroup = (group) => PATCH_STYLES.filter((s) => s.group === group);

function Tiles({ items, className = "" }) {
  return (
    <div className={`iz-tiles ${className}`}>
      {items.map((s, i) => (
        <Link key={s.slug} href={`${PATCHES_HREF}/${s.slug}`} className="iz-tile iz-reveal" style={{ "--d": i % 3 }}>
          <img src={s.image} alt={s.alt} loading="lazy" />
          <span className="iz-tile__body">
            <strong>{s.name}</strong>
            <span>{s.short}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Every patch page as photo cards, for the main Patches page. */
export default function PatchStyles() {
  return (
    <section id="styles" className="iz-root iz-container iz-section iz-patchgroups">
      <div>
        <div className="iz-section-head iz-reveal iz-tiles__head">
          <span className="iz-eyebrow">Patch options</span>
          <h2 className="iz-h2">Choose a patch style</h2>
        </div>
        <Tiles items={inGroup("style")} />
      </div>
      <div>
        <h2 className="iz-h2 iz-tiles__head">Patches by use</h2>
        <Tiles items={inGroup("use")} className="iz-tiles--five" />
      </div>
      <div>
        <h2 className="iz-h2 iz-tiles__head">Labels and special finishes</h2>
        <Tiles items={inGroup("special")} />
      </div>
      <div>
        <h2 className="iz-h2 iz-tiles__head">Not sure? Start here</h2>
        <PatchLinks links={inGroup("guide").map((s) => [s.slug, s.short])} />
      </div>
    </section>
  );
}

/** Up to six cards from the same group as the page being viewed. */
export function RelatedPatches({ current }) {
  const group = current.group === "guide" ? "style" : current.group;
  return (
    <section id="styles" className="iz-root iz-container iz-section">
      <div className="iz-section-head iz-reveal iz-tiles__head">
        <h2 className="iz-h2">More patch options</h2>
        <p>
          <Link href={`${PATCHES_HREF}#styles`} className="iz-link">See all patch options →</Link>
        </p>
      </div>
      <Tiles items={inGroup(group).filter((s) => s.slug !== current.slug).slice(0, 6)} />
    </section>
  );
}

/** Rows linking to other patch pages. links: [[slug, text]] */
export function PatchLinks({ links }) {
  return (
    <div className="iz-patchlinks">
      {links.map(([slug, text]) => (
        <Link key={slug} href={`${PATCHES_HREF}/${slug}`}>
          <strong>{PATCH_STYLES.find((s) => s.slug === slug).name}</strong>
          <span>{text}</span>
        </Link>
      ))}
    </div>
  );
}
