import PageHero from "./ui/PageHero";
import QuickQuote from "./ui/QuickQuote";

const TYPE_BY_CRUMB = {
  "Embroidery Digitizing": "Digitizing",
  "Vector Art Conversion": "Vector Art",
  "Custom Patches": "Custom Patches",
};

const FILE_CHECKS = ["4–5 hr standard delivery", "3 hr rush jobs", "Free unlimited quotes", "First order free"];

// Service page hero with a quick quote card. Props kept from the old design.
export default function InnerHero({ subheading, headingone, headingtwo, paragraph, checks = FILE_CHECKS }) {
  return (
    <PageHero
      crumb={subheading}
      title={headingone}
      highlight={headingtwo}
      description={paragraph}
      aside={<QuickQuote title="Place an order" defaultType={TYPE_BY_CRUMB[subheading]} />}
    >
      <ul className="iz-checks">
        {checks.map((c) => (
          <li key={c}><span className="iz-check" aria-hidden="true">✓</span>{c}</li>
        ))}
      </ul>
    </PageHero>
  );
}
