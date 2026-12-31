import { getAgents } from "@/lib/portal";
import { buildMetadata } from "@/lib/seo";
import SecondHero from "../components/SecondHero"
import OrderForm from "../components/OrderForm"
import Breadcrumbs from "../components/ui/Breadcrumbs"

export const metadata = buildMetadata({
    title: "Place an Order: Digitizing, Vector & Patches | Inizio",
    description: "Upload your artwork and order embroidery digitizing, vector art or custom patches in minutes. Free quotes 24/7, and your first order is free.",
    canonical: "https://www.iniziosolutions.com/place-an-order",
});


// Reading the address here (not in the form) keeps the whole page in the server's HTML.
export default async function PlaceAnOrder({ searchParams }){
    const [agents, params] = await Promise.all([getAgents(), searchParams]);

    return(
        <>
        <Breadcrumbs trail={[["Place an Order", "/place-an-order"]]} />
        <SecondHero subheading="Place an Order"
                        headingone={"Place an"}
                        heading="Order"
                        description="Tell us what you need and upload your artwork. We'll send back a clean, machine-ready embroidery file, print-ready vector or patch quote fast. Your first order is free." />

        <OrderForm agents={agents} params={params} />
        </>
    )
}
