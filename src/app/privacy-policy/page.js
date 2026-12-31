import { buildMetadata } from "@/lib/seo";
import SecondHero from "../components/SecondHero"
import Breadcrumbs from "../components/ui/Breadcrumbs"

export const metadata = buildMetadata({
    title: "Privacy Policy | Inizio Solutions",
    description: "How Inizio Solutions, LLC collects, uses and protects your personal information and design files when you use our website and services.",
    canonical: "https://www.iniziosolutions.com/privacy-policy",
});
export default function PrivacyPolicy() {
    return (

        <>
            <Breadcrumbs trail={[["Privacy Policy", "/privacy-policy"]]} />
                <SecondHero subheading="Privacy & Policy"
                    headingone={"Privacy & Policy"}
                    heading=""
                    description=""

                />
                <section className="iz-root iz-container iz-section" style={{ paddingTop: 56 }}>
                    <div className="iz-prose">
                        {/* <h1 className="pt-3 text-center">Privacy & Policy – Inizio Solutions, LLC</h1> */}
                        <p>Inizio Solutions, LLC is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit or use our website <a href="https://www.iniziosolutions.com" target="_blank"><span className="content-color text-lowercase">www.iniziosolutions.com</span></a> (the “Site”) or place an order with us.
                            <br /> By using the Site or our services, you agree to the collection and use of information in accordance with this policy.
                        </p>


                        <h3>1. Information We Collect</h3>
                        <p>We collect information that you voluntarily provide, such as:</p>
                        <ul>
                            <li><strong>Contact details:</strong> name, email address, phone number, company name</li>
                            <li><strong>Order information:</strong> artwork files, design details, service requests</li>
                            <li><strong>Billing information:</strong> billing address and payment details</li>
                            <li><strong>Usage data:</strong> IP address, browser type, pages visited, date/time</li>
                        </ul>

                        <h3>2. How We Use Your Information</h3>
                        <p>We use the information we collect to:</p>
                        <ul>
                            <li>Process and fulfill your orders</li>
                            <li>Communicate with you about your requests and account</li>
                            <li>Improve our Site and services</li>
                            <li>Provide customer support</li>
                            <li>Send updates and marketing (with consent)</li>
                        </ul>

                        <h3>3. Cookies and Tracking</h3>
                        <p>With your permission, we use Google Analytics to understand how the Site is used, and the Meta Pixel to measure our advertising. Both set cookies and receive usage data. They stay off unless you choose “Accept” in our cookie banner.</p>
                        <p>You can change your choice at any time with the “Cookie Settings” link at the bottom of every page. We also store your cookie choice in your browser, along with what the Site needs to take orders and payments.</p>

                        <h3>4. Security of Information</h3>
                        <p>We follow industry best practices to protect your personal information from unauthorized access, alteration, or disclosure. However, no method of transmission over the Internet is 100% secure.</p>

                        <h3>5. Disclosure of Information</h3>
                        <p>We may share your data with:</p>
                        <ul>
                            <li>Service providers assisting with order processing or analytics</li>
                            <li>Legal authorities if required by law</li>
                            <li>Third parties in connection with a business transfer</li>
                        </ul>
                        <p>We do not sell your personal information to third parties.</p>

                        <h3>6. Changes to This Policy</h3>
                        <p>We may update this Privacy Policy from time to time. Any changes will be posted here with an updated effective date.</p>

                        <p>If you have any questions, contact us at <a href="mailto:orders@iniziosolutions.com"><span className="content-color text-lowercase">orders@iniziosolutions.com</span></a>.</p>
                    </div>
                </section>

        </>

    )
}