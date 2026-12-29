import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";
import { posts, SITE_URL } from "../../lib/blog";

const title = "Food, Nutrition & AI Tracking Guides | Alviva";
const description = "Explore practical food nutrition guides, learn about everyday meals and understand how AI food photo estimates work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/blog" },
  openGraph: { title, description, type: "website", url: SITE_URL + "/blog", siteName: "Alviva", images: [SITE_URL + posts[0].image.src] },
  twitter: { card: "summary_large_image", title, description, images: [SITE_URL + posts[0].image.src] }
};

export default function BlogPage() {
  return <>
    <main className="wrap blog-index">
      <header className="blog-intro">
        <span className="eyebrow">THE ALVIVA BLOG</span>
        <h1>Food, nutrition &amp; everyday meals.</h1>
        <p className="lead">Explore the nutrition behind familiar foods and learn how food photo estimates work.</p>
      </header>
      <div className="blog-grid">
        {posts.map(post => (
          <article key={post.slug} className="blog-card">
            <Link href={"/blog/" + post.slug} className="blog-card-link" aria-label={"Read " + post.title}>
              <Image src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} className="blog-card-image" sizes="(max-width: 760px) 100vw, 50vw" />
              <div className="blog-card-content">
                <p className="muted" style={{ fontSize: 12, margin: "0 0 12px" }}>Photo: {post.image.credit.author} · {post.image.credit.license}</p>
                <span className="blog-category">{post.category}</span>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
                <div className="blog-card-meta"><span>{post.readTime}</span><span>Read article ↗</span></div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
    <Footer/>
  </>;
}
