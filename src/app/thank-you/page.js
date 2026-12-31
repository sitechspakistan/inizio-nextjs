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
            Our team will review your requirements and begin the process shortly. Digital files are usually delivered within
            4–5 hours. For patches, caps and custom embroidery, we’ll confirm the delivery date with you. For digitizing, vector and patch orders,
            we’ll also email your login details, so you can follow your order and download your files. If you have
            any questions, email us at orders@iniziosolutions.com.
        </StatusPage>
        </>
    )
}
