import Link from "next/link";
import { DESIGN_SIZE } from "./plans";

/** What size a plan covers. Shown under the plan cards and at checkout. */
export default function SizeNote() {
  return (
    <div className="iz-sizenote">
      <strong>Plans include designs {DESIGN_SIZE}</strong>
      <p>
        Larger designs, such as jacket backs, are <Link href="/pricing" className="iz-link">priced separately</Link> and added for
        each design. Need them often? <Link href="/subscription#subscribe" className="iz-link">Ask for a custom plan</Link>.
      </p>
    </div>
  );
}
