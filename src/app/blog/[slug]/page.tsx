import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import { findPost, posts, SITE_URL, type BlogPhoto } from "../../../lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const url = SITE_URL + "/blog/" + post.slug;
  const title = post.title + " | Alviva";
  const image = SITE_URL + post.image.src;
  return {
    title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { title, description: post.description, type: "article", url, siteName: "Alviva", publishedTime: post.date, modifiedTime: post.dateModified, images: [{ url: image, width: post.image.width, height: post.image.height, alt: post.image.alt }] },
    twitter: { card: "summary_large_image", title, description: post.description, images: [image] }
  };
}

function PhotoCaption({ photo }: { photo: BlogPhoto }) {
  return <figcaption>{photo.caption} Photo: <a href={photo.credit.source}>{photo.credit.author}</a> · <a href={photo.credit.licenseUrl}>{photo.credit.license}</a> · Resized and converted to WebP.</figcaption>;
}

function BiryaniTable() {
  return <div className="blog-table-wrap">
    <table className="blog-table">
      <caption>Published chicken biryani nutrition examples</caption>
      <thead><tr><th scope="col">Source</th><th scope="col">Declared amount</th><th scope="col">Energy</th></tr></thead>
      <tbody>
        <tr><td><a href="https://www.nhsfife.org/media/en4zry0a/takeaway-cookbook.pdf#page=27">NHS Fife recipe</a></td><td>One recipe serving, without sides</td><td>267 kcal</td></tr>
        <tr><td><a href="https://www.target.com/p/-/A-89908111">Deep Indian Kitchen (US)</a></td><td>One 255 g tray</td><td>380 kcal</td></tr>
        <tr><td><a href="https://www.tesco.com/shop/en-GB/products/321964065">Tesco chicken tikka biryani (UK)</a></td><td>One 400 g nominal pack</td><td>525 kcal</td></tr>
      </tbody>
    </table>
  </div>;
}

export default async function BlogArticle({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const url = SITE_URL + "/blog/" + post.slug;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BlogPosting", headline: post.title, description: post.description, image: SITE_URL + post.image.src, datePublished: post.date, dateModified: post.dateModified, author: { "@type": "Organization", name: "Alviva", url: SITE_URL }, publisher: { "@type": "Organization", name: "Alviva", url: SITE_URL }, mainEntityOfPage: url, inLanguage: "en" },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: SITE_URL + "/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: url }
      ]}
    ]
  };

  return <>
    <main className="wrap blog-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}/>
      <nav aria-label="Breadcrumb" className="blog-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/blog">Blog</Link><span aria-hidden="true"> / </span><span>{post.category}</span></nav>
      <article>
        <header className="blog-article-header">
          <span className="blog-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="lead">{post.description}</p>
          <div className="blog-byline"><span>By Alviva (AI-assisted)</span><time dateTime={post.date}>{post.dateLabel}</time><span>{post.readTime}</span></div>
        </header>
        <figure className="blog-hero">
          <Image src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} sizes="(max-width: 760px) 100vw, 1000px" preload />
          <PhotoCaption photo={post.image}/>
        </figure>
        <div className="blog-reading-layout">
          <aside className="blog-toc" aria-label="Article contents">
            <strong>In this article</strong>
            <ul>{post.sections.map(section => <li key={section.id}><a href={"#" + section.id}>{section.heading}</a></li>)}</ul>
          </aside>
          <div className="blog-prose">
            {post.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {post.sections.map(section => (
              <section key={section.id} id={section.id}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                {post.slug === "chicken-biryani-calories" && section.id === "serving-examples" && <BiryaniTable/>}
                {section.table && <div className="blog-table-wrap"><table className="blog-table"><caption>{section.table.caption}</caption><thead><tr><th scope="col">Source</th><th scope="col">Declared amount</th><th scope="col">Energy</th></tr></thead><tbody>{section.table.rows.map(row => <tr key={row.href}><td><a href={row.href}>{row.label}</a></td><td>{row.amount}</td><td>{row.energy}</td></tr>)}</tbody></table></div>}
                {section.image && <figure className="blog-figure"><Image src={section.image.src} alt={section.image.alt} width={section.image.width} height={section.image.height} sizes="(max-width: 760px) 100vw, 740px"/><PhotoCaption photo={section.image}/></figure>}
                {section.points && (section.id === "faq" ? <div className="blog-faq">{section.points.map(point => <details key={point.label}><summary>{point.label}</summary><p>{point.text}</p></details>)}</div> : <ul>{section.points.map(point => <li key={point.label}><strong>{point.label}:</strong> {point.text}</li>)}</ul>)}
              </section>
            ))}
            <section className="blog-cta"><h2>Explore Alviva&apos;s food diary.</h2><p>Alviva is in testing. Request early access and launch updates for photo-based food logging.</p><Link href="/#early-access" className="button">Get early access ↗</Link></section>
            <section className="blog-sources"><h2>Sources</h2><ol>{post.sources.map(source => <li key={source.href}><a href={source.href}>{source.title}</a></li>)}</ol><p className="muted">This AI-assisted article draws on the published sources above and has not been reviewed by a registered dietitian. It provides general food information, not a prescribed intake or medical advice. Published examples are not recommended portions.</p></section>
            <section><h2>More food nutrition guides</h2><ul>{posts.filter(related => related.slug !== post.slug).map(related => <li key={related.slug}><Link href={"/blog/" + related.slug}>{related.title}</Link></li>)}</ul></section>
            <Link className="text-link" href="/blog">← All articles</Link>
          </div>
        </div>
      </article>
    </main>
    <Footer/>
  </>;
}
