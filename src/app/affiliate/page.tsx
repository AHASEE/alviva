import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, CheckCircle2, Dumbbell, HeartHandshake, Megaphone, Users } from "lucide-react";
import InterestForm from "../../components/InterestForm";
import Footer from "../../components/Footer";
import EarningsCalculator from "./EarningsCalculator";
import "./affiliate.css";

const title = "Alviva Affiliate Program | Planned 30% Recurring Commission";
const description = "Join the Alviva affiliate interest list for food, fitness and wellness creators. Explore the planned 30% recurring commission for 12 months of eligible referred subscriptions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://alviva.app/affiliate" },
  openGraph: { title, description, type: "website", url: "https://alviva.app/affiliate", siteName: "Alviva" },
  twitter: { card: "summary", title, description },
};

const audiences = [
  { Icon: Camera, title: "Food bloggers", text: "Create recipe, restaurant and everyday meal content." },
  { Icon: Dumbbell, title: "Fitness creators", text: "Introduce a food diary alongside your training content." },
  { Icon: HeartHandshake, title: "Wellness communities", text: "Share practical tools and honest nutrition information." },
  { Icon: Megaphone, title: "App reviewers", text: "Explore photo-based food logging with your audience." },
];

const steps = [
  ["Register your interest", "Share your email and social profile or website. We review applications for audience and content fit."],
  ["Review your invitation", "If selected, review the final commission, attribution and payout terms before joining. Referral tools are not live yet."],
  ["Share after launch", "Once approved and tracking is available, share your assigned referral link or code and earn on eligible paid subscriptions."],
];

export default function Affiliate() {
  return <><main className="partner-page">
    <section className="wrap partner-hero">
      <div className="partner-hero-content">
        <div className="partner-status"><span aria-hidden="true"/> Pre-launch affiliate interest list</div>
        <h1>Share Alviva.<br/><em>Earn recurring<br className="partner-desktop-break"/> commission.</em></h1>
        <p className="partner-lead">Introduce a simpler, photo-based food diary to your audience. Join our planned affiliate program for creators, bloggers and wellness communities.</p>
        <div className="partner-offer-inline"><strong>30%</strong><div><b>Planned recurring commission</b><span>First 12 months of eligible referred subscriptions</span></div></div>
        <div className="partner-actions"><a href="#affiliate-interest" className="button">Join the interest list <ArrowUpRight size={18}/></a><a href="#commission-estimator" className="partner-secondary">Estimate earnings →</a></div>
        <p className="partner-hero-note">Free to apply. Final written terms, approval and program launch required.</p>
      </div>
      <figure className="partner-hero-figure">
        <div className="partner-hero-stage">
          <div className="partner-hero-photo"><Image src="/images/affiliate/photographing-food.webp" alt="Hands holding a smartphone above a restaurant appetizer" width={810} height={1080} sizes="(max-width: 760px) 65vw, 30vw" preload /></div>
          <div className="partner-hero-phone"><div className="partner-phone-frame"><Image src="/images/affiliate/food-scan-testing.webp" alt="Actual early Alviva test build food scan screen in a three-dimensional phone frame" width={738} height={1600} sizes="(max-width: 760px) 36vw, 200px"/></div></div>
        </div>
        <figcaption>Actual September 2026 app testing screen. Photo: <a href="https://commons.wikimedia.org/wiki/File:Photographing_food.jpg">FranHogan</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized, WebP, displayed cropped. Not an Alviva endorsement.</figcaption>
      </figure>
    </section>
    <div className="partner-strip"><div className="wrap partner-strip-inner">
      <span><CheckCircle2 size={21}/> No application fee</span>
      <span><Users size={21}/> No stated follower minimum</span>
      <span><HeartHandshake size={21}/> Honest content & transparent terms</span>
    </div></div>

    <section className="wrap partner-section" id="commission-estimator">
      <div className="partner-section-heading"><h2>See how commission could add up.</h2><p>Adjust the number of eligible referrals and revenue to explore the proposed launch offer.</p></div>
      <EarningsCalculator/>
    </section>

    <section id="affiliate-interest" className="wrap section access partner-application">
      <div><span className="eyebrow">APPLY FOR EARLY PARTNER ACCESS</span><h2>Become an Alviva affiliate.</h2><p>Tell us where you publish and who your content reaches. We welcome creators interested in US, UK and European audiences, as well as other communities. Affiliate enrollment and tracking are not yet live.</p><ul className="partner-apply-list"><li><CheckCircle2 size={19}/> Free, non-binding interest registration</li><li><CheckCircle2 size={19}/> Review final terms before participating</li></ul><p className="partner-contact">Questions? <a href="mailto:abdulhaseeb1.dev@gmail.com">Contact Alviva</a></p></div>
      <InterestForm affiliate />
    </section>

    <section className="wrap partner-section partner-product">
      <div className="partner-product-art"><figure><Image src="/images/affiliate/food-scan-testing.webp" alt="Early Calorie Calculator testing app screen showing food scan and nutrient summary" width={738} height={1600} sizes="(max-width:760px) 260px, 290px"/><figcaption>Actual early testing screenshot (September 2026). Interface may change.</figcaption></figure></div>
      <div><h2>A food diary worth introducing.</h2><p className="partner-lead">Alviva is building food photo recognition, nutrition estimates and meal logging in one place.</p><ul className="partner-feature-list"><li><Camera size={23}/><div><b>Snap a meal</b><p>Identify visible foods using a photo.</p></div></li><li><CheckCircle2 size={23}/><div><b>Review estimates</b><p>Check suggested portions and nutrients before logging.</p></div></li><li><Users size={23}/><div><b>Follow everyday progress</b><p>Keep meals and daily nutrition totals together.</p></div></li></ul><p className="muted">Currently in testing. AI nutrition estimates are approximate.</p><Link href="/#how-it-works" className="partner-secondary">Explore how Alviva works →</Link></div>
    </section>

    <section className="wrap partner-section"><div className="partner-section-heading"><h2>Built for creators with a relevant audience.</h2><p>You don’t need a massive following. We look for relevant, honest content and a good community fit.</p></div>
      <div className="partner-audiences">{audiences.map(({ Icon, title, text }) => <article key={title}><Icon size={28}/><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="wrap partner-section">
      <div className="partner-section-heading"><h2>How the program will work.</h2></div>
      <ol className="partner-steps">{steps.map(([heading, text], i) => <li key={heading}><span className="partner-step-number">{i + 1}</span><h3>{heading}</h3><p>{text}</p></li>)}</ol>
    </section>

    <section className="wrap section faq" id="affiliate-terms">
      <span className="eyebrow">GENERAL CONDITIONS · UPDATED 7 OCTOBER 2026</span>
      <h2>Commission, eligibility & terms.</h2>
      <details><summary>What does the planned 30% offer mean?<span>+</span></summary><p>The proposed commission is 30% of eligible subscription revenue actually received by Alviva, after discounts, taxes, refunds, chargebacks and payment or app-store fees. It applies to payments within the first 12 months after a referred customer’s first paid subscription, while that subscription remains active. Free trials and unpaid signups do not earn commission.</p><p>Example: $5 of eligible revenue would earn $1.50. This illustrates the calculation; it is not a subscription price or an income promise.</p></details>
      <details><summary>Is the program live, and am I guaranteed acceptance?<span>+</span></summary><p>Alviva is in testing. This form collects interest only; it does not create a partnership, reserve a commission rate or guarantee acceptance. The 30% offer is planned and may change before launch. Final written terms must be shared and accepted before participation. There is no application fee or purchase requirement.</p></details>
      <details><summary>How will referrals and payouts be handled?<span>+</span></summary><p>Only verified referrals through approved tracking will qualify. Attribution rules, the referral window, payout method, currency, minimum balance and schedule will be provided before enrollment. No commissions accrue before approval and program activation. Refunded, disputed, fraudulent and self-referred purchases do not qualify.</p></details>
      <details><summary>What are the promotion guidelines?<span>+</span></summary><p>Use honest descriptions and clearly disclose your affiliate relationship. Do not spam, impersonate Alviva, submit fake referrals or promise guaranteed weight loss or exact AI calorie estimates. Do not purchase ads using Alviva’s brand name without written permission. Participation may be declined or ended for misuse.</p></details>
      <details><summary>How will you use my application details?<span>+</span></summary><p>We use your details to review your interest and contact you about this program. Your request is submitted on this website and sent to our email inbox through Resend. Do not include health information or sensitive documents. You can withdraw your interest or request deletion by emailing abdulhaseeb1.dev@gmail.com. See our <a href="/privacy">Privacy Policy</a>.</p></details>
    </section>

    <section className="wrap partner-final"><div><h2>Interested in partnering with Alviva?</h2><p>Register now to hear about the planned program.</p></div><a href="#affiliate-interest" className="button">Join the interest list <ArrowUpRight size={18}/></a></section>
  </main><Footer /></>;
}
