import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import '../styles/bootstrap.min.css';
import '../styles/animate.css';
import '../styles/custom-animation.css';
import '../styles/flaticon.css';
import '../styles/font-awesome-pro.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '../styles/meanmenu.css';
import '../styles/magnific-popup.css';
import '../styles/spacing.css';
import '../styles/style.css';
import '../styles/custom.css';
import '../styles/custom.min.css'
import '../styles/redesign.css';
import '../styles/redesign-pages.css';

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-space-grotesk", display: "swap" });
import Header from "./includes/Header";
import Footer from "./includes/Footer";
import WhatsAppButton from "./components/WhatsappBtn";
import ChatBot from "./components/ChatBot";
import SiteMotion from "./components/ui/SiteMotion";
import CookieConsent from "./components/CookieConsent";
import NewYear from "./components/NewYear";


// export const metadata = {
//   title: "Inizio Solutions | Embroidery Digitizing & Vector Art",
//   description: "Inizio Solutions is a full-service digital agency helping startups and enterprises build AI automations, SaaS platforms, and high-performing websites. We also craft logos and branding that power business growth.",
//   alternates: {
//     canonical: "https://www.iniziosolutions.com",
//   },
//   icons: {
//     icon: "/assets/images/inizo-logo.webp",
//   },
//   metadataBase: new URL("https://www.iniziosolutions.com"),

//   openGraph: {
//     title: "Inizio Solutions | Embroidery Digitizing & Vector Art",
//     description: "Inizio Solutions is a full-service digital agency helping startups and enterprises build AI automations, SaaS platforms, and high-performing websites. We also craft logos and branding that power business growth.",
//     url: "https://www.iniziosolutions.com",
//     siteName: "Inizio Solutions",
//     images: [
//       {
//         url: "https://www.iniziosolutions.com/assets/images/open-graph.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Inizio Solutions Logo",
//       },
//     ],
//     type: "website",
//   },
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Header />
        <div className="body-overlay"></div>
        <main>{children}</main>


        <Footer />
        <SiteMotion />
        <NewYear />
        <WhatsAppButton />
        <ChatBot />
        <CookieConsent />


      </body>

    </html >
  );
}
