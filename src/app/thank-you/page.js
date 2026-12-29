import Link from "next/link"
import StatusPage from "../components/ui/StatusPage"
import TrackConversion from "../components/TrackConversion"

export default function ThankYou() {
    return (
        <>
        <TrackConversion />
        <StatusPage
            icon="✓"
            title="Thank you for placing"
            highlight="your order!"
            actions={
                <>
                    <Link href="/" className="iz-btn iz-btn--ink">Back to home</Link>
                    <Link href="/place-an-order" className="iz-btn iz-btn--outline">Place another order</Link>
                </>
            }
        >
<<<<<<< HEAD
            Our team will review your requirements and begin the process shortly. Digital files are usually delivered within
            4–5 hours. For patches and caps, we’ll confirm the delivery date with you. We appreciate your trust in our services and look forward to delivering high-quality results. If you have
=======
            Our team will review your requirements and begin the process shortly. You can expect your work to be delivered within
            3 - 4 hours. We’ll email you your login details, so you can follow your order and download your files. We appreciate your trust in our services and look forward to delivering high-quality results. If you have
<<<<<<< Updated upstream
=======
>>>>>>> 27bd2e0ae296fa3ea01eebb070b0280ce28aa834
>>>>>>> Stashed changes
            any questions, email us at orders@iniziosolutions.com.
        </StatusPage>
        </>
    )
}
