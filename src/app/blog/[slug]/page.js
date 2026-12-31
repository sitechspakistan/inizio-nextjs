import { buildMetadata } from "@/lib/seo";
import blog from "@/data/post.json"
import Link from "next/link";
import ContactForm from "@/app/components/ContactForm";
import SideBar from "@/app/components/SideBar";
import PageHero from "@/app/components/ui/PageHero";
import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import { LOGO, SITE } from "@/lib/schema";

// The service page that matches each post ("service" in post.json).
const SERVICES = {
    "embroidery-digitizing": "embroidery digitizing service",
    "vector-art": "vector art conversion service",
};

const articleSchema = (post) => ({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seo.description,
    image: SITE + post.image,
    datePublished: new Date(`${post.date} UTC`).toISOString().slice(0, 10),
    author: { "@type": "Organization", name: "Inizio Solutions", url: SITE },
    publisher: { "@type": "Organization", name: "Inizio Solutions", url: SITE, logo: { "@type": "ImageObject", url: LOGO } },
    mainEntityOfPage: post.seo.canonical,
});


export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = blog.find((p) => p.slug === slug);

    if (!post) return { title: "Post not found" };

    return buildMetadata({
        title: post.seo.title,
        description: post.seo.description,
        canonical: post.seo.canonical,
        image: post.image,
        type: "article",
    });
}


export default async function BlogDetail({ params }) {
    const { slug } = await params;
    const post = blog.find((p) => p.slug === slug);

    if (!post) return <p>Post not found!</p>;

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(post)).replace(/</g, "\\u003c") }} />
            <Breadcrumbs trail={[["Blog", "/blog"], [post.title, `/blog/${post.slug}`]]} />
            <PageHero className="iz-phero--post" crumb={<Link href="/blog">Blog</Link>} title={post.title}>
                <span className="iz-post-card__date">{post.date}</span>
            </PageHero>

            <section className="iz-root iz-container iz-section" style={{ paddingTop: 48 }}>
                <div className="iz-blog-layout">
                    <article>
                        <img className="iz-article__cover" src={post.image} alt={post.title} />
                        <div className="iz-prose" dangerouslySetInnerHTML={{ __html: post?.content || "" }} />
                        <p className="iz-post-next">
                            Need this done for you? See our{" "}
                            <Link href={`/services/${post.service}`} className="iz-link">{SERVICES[post.service]}</Link>{" "}
                            or <Link href="/pricing" className="iz-link">check our prices</Link>.
                        </p>
                        <p style={{ marginTop: 40 }}>
                            <Link href="/blog" className="iz-back">← Back to all posts</Link>
                        </p>
                    </article>
                    <aside>
                        <SideBar />
                    </aside>
                </div>
            </section>
            <ContactForm />
        </>
    );
}

export async function generateStaticParams() {
    return blog
        .filter((post) => post.slug)
        .map((post) => ({
            slug: post.slug,
        }));
}
