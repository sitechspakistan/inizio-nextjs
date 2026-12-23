import FaqList from "../ui/FaqList";
import { HOME_FAQS } from "./faqData";

export default function HomeFaq() {
  return <FaqList id="faq" title="Questions shops ask us" items={HOME_FAQS} />;
}
