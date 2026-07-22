import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { Section } from "./components/Section";
import { PortfolioGallery } from "./components/PortfolioGallery";
import { QuoteForm } from "./components/QuoteForm";
import { ResponsiveImage } from "./components/ResponsiveImage";
import { business, proofPoints, services } from "./lib/site-data";

const serviceLayoutClasses = [
  "lg:col-span-2",
  "",
  "",
  "lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
  "lg:col-span-2",
  ""
];

export default function Home() {
  return (
    <main>
      <section className="relative min-h-[75svh] max-h-[75svh] overflow-hidden bg-ink md:min-h-[100svh] md:max-h-none">
        <ResponsiveImage
          src="./images/hero-hawthorne-wrap.png"
          widths={[640, 1280, 1672]}
          sizes="100vw"
          alt="Luxury vehicle with a premium wrap in Portland"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover [object-position:60%_50%] md:object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,12,0.96),rgba(7,9,12,0.66),rgba(7,9,12,0.2)),linear-gradient(0deg,rgba(7,9,12,1),rgba(7,9,12,0.08)_45%,rgba(7,9,12,0.28))]" />
        <div className="relative z-10 flex min-h-[75svh] max-h-[75svh] flex-col md:min-h-[100svh] md:max-h-none">
          <header className="container flex items-center justify-between py-5">
            <a href="#" className="font-display text-lg font-semibold tracking-[0.24em] text-white">
              MCW
            </a>
            <nav className="hidden items-center gap-8 text-sm text-steel md:flex">
              <a href="#services">Services</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#quote">Quote</a>
              <a href="#contact">Contact</a>
            </nav>
            <a href={business.phoneHref} className="button-ghost">Call Now • (305) 318-8302</a>
          </header>

          <div className="container flex flex-1 items-center pb-10 pt-8 md:pb-24 md:pt-20">
            <div className="max-w-3xl">
              <p className="eyebrow">Portland luxury automotive customization</p>
              <h1 className="mt-5 font-display text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-8xl">
                Transform. Protect. Elevate.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-platinum/86 sm:text-xl">
                Premium Vehicle Wraps & Paint Protection in Portland, Oregon.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#quote" className="button-primary">
                  Get a Quote
                </a>
                <a href="#portfolio" className="button-secondary">
                  View Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section id="services" className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Services</p>
            <h2>Services that look and feel like premium automotive work.</h2>
            <p>
              Less list, more proof. Each finish is built around material choice, panel discipline, and the kind of detail expensive vehicles deserve.
            </p>
          </div>

          <div className="grid auto-rows-[minmax(330px,auto)] gap-4 lg:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.title} className={`service-card group ${serviceLayoutClasses[index]}`}>
                <ResponsiveImage
                  src={service.image}
                  alt={service.title}
                  widths={[480, 768, 1080, 1448]}
                  sizes={
                    [0, 4, 7].includes(index)
                      ? "(min-width: 1024px) 66vw, 100vw"
                      : "(min-width: 1024px) 33vw, 100vw"
                  }
                  loading="lazy"
                  decoding="async"
                  className="service-card-media absolute inset-0 h-full w-full"
                />
                <div className="service-card-overlay" />
                <div className="service-card-content">
                  <div>
                    <span>{String(index + 1).padStart(2, "0")} / {service.kicker}</span>
                    <h3>{service.title}</h3>
                  </div>
                  <p>{service.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="portfolio" className="section bg-graphite/55">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <h2>High-end presentation for private vehicles and commercial fleets.</h2>
            <p>Filter by finish type and explore the level of polish expected from a premium Portland wrap studio.</p>
          </div>
          <PortfolioGallery />
        </div>
      </Section>

      <Section className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="section-heading mb-0">
            <p className="eyebrow">Before / After</p>
            <h2>A premium finish should feel obvious before anyone asks what changed.</h2>
            <p>
              Use the slider to compare the restrained stock look with a satin wrapped finish. The goal is transformation without losing the vehicle's original presence.
            </p>
          </div>
          <BeforeAfterSlider />
        </div>
      </Section>

      <Section className="section bg-white/[0.03]">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Why Choose Us</p>
            <h2>Quiet confidence, exacting work, and materials worthy of the car.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-5">
            {proofPoints.map((point) => (
              <div key={point} className="proof-card">
                <span />
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="quote" className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="section-heading mb-0">
            <p className="eyebrow">Request a Quote</p>
            <h2>Tell us about the vehicle. We will help shape the right finish.</h2>
            <p>
              Share the car, service, and goals. Dmitry will review the details and follow up with next steps for a premium installation.
            </p>
            <div className="mt-8 grid gap-4 text-sm text-steel">
              <p>Typical project range: $3,000-$10,000+ depending on scope, material, and vehicle condition.</p>
              <p>For fast scheduling, include photos and timeline details in your message.</p>
            </div>
          </div>
          <QuoteForm />
        </div>
      </Section>

      <Section id="contact" className="section bg-graphite/60">
        <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-white md:text-5xl">
              {business.name}
            </h2>
            <div className="mt-8 space-y-3 text-steel">
              <p>{business.addressLine1}</p>
              <p>{business.addressLine2}</p>
              <p>Phone: {business.phone}</p>
              <p>Email: {business.email}</p>
              <p>Contact: {business.contact}</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={business.phoneHref} className="button-primary">Call Now</a>
              <a href={business.emailHref} className="button-secondary">Email</a>
              <a href={business.instagramHref} className="button-secondary">Instagram</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-white/10 shadow-premium">
            <iframe
              title="Magic City Wraps location map"
              src="https://www.google.com/maps?q=133%20SE%209th%20Ave%2C%20Portland%2C%20OR%2097214&output=embed"
              className="h-[420px] w-full grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Section>
    </main>
  );
}
