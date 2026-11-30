import type { Metadata } from 'next';
import Link from 'next/link';
import { Chapter, Headed } from '@/components/sf/HomeSections';
import { HeaderSentinel } from '@/components/sf/PageTitle';
import Picture from '@/components/sf/Picture';
import Reveal from '@/components/sf/Reveal';
import * as content from '@/content/services';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'SF Muse connects creative direction with commercial thinking for hospitality, wellness, beauty and lifestyle businesses.',
};

/**
 * Shaping Perception Through Experience — the client's Services copy with
 * the November Pastel revisions, on the homepage's frame: a black hero, then rooms alternating
 * champagne and noir, then the black footer. Each service
 * opens on its title and promise, then sets its packages and starting rates as a
 * rate card beside its photograph.
 */
export default function ServicesPage() {
  const { hero, create, services } = content;

  return (
    <main id="main" className="sf-inner sf-svc">
      {/* HERO — the studio under its spotlight, the words in its dark third. */}
      <section className="sf-svc-hero">
        <figure className="sf-svc-hero__media">
          <Picture plate={hero.image} loading="eager" />
        </figure>
        <div className="sf-svc-hero__scrim" aria-hidden="true" />
        <div className="sf-container sf-svc-hero__inner">
          <h1 className="sf-svc-hero__title">
            <Headed head={hero.title} />
          </h1>
          <div className="sf-svc-hero__body">
            {hero.texts.map((t) => (
              <p className="sf-svc-hero__text" key={t.slice(0, 24)}>
                {t}
              </p>
            ))}
          </div>
        </div>
      </section>
      <HeaderSentinel />

      {/* 01 — WHAT WE CREATE: the masthead, then the four services, each its
          own room, the plate alternating sides. */}
      <section className="sf-section sf-room sf-room--ivory sf-svc-create">
        <div className="sf-container">
          <Chapter label={`(${create.label})`} num={1} />
          <div className="sf-svc-create__masthead">
            <Reveal as="h2" className="sf-room__head">
              <Headed head={create.head} />
            </Reveal>
            <div className="sf-svc-create__intro">
              <Reveal as="p" className="sf-room__lead" delay={90}>
                {create.text}
              </Reveal>
              <Reveal as="p" className="sf-svc-create__terms" delay={150}>
                {create.terms}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`sf-section sf-room sf-svc-service${i % 2 === 0 ? ' sf-room--noir' : ' sf-room--ivory sf-svc-service--mirror'}`}
          aria-labelledby={`${s.id}-title`}
        >
          <div className="sf-container sf-svc-service__grid">
            <div className="sf-svc-service__head">
              <Reveal as="p" className="sf-svc-service__label">
                {s.label}
              </Reveal>
              <Reveal as="h3" className="sf-svc-service__title" delay={60}>
                <span id={`${s.id}-title`}>{s.title}</span>
              </Reveal>
            </div>
            <Reveal as="p" className="sf-room__lead sf-svc-service__text" delay={120}>
              {s.text}
            </Reveal>
            <Reveal as="figure" className="sf-svc-service__figure" curtain>
              <Picture plate={s.image} />
            </Reveal>
            <div className="sf-svc-service__body">
              <ul className="sf-svc-service__packages">
                {s.packages.map((pkg, j) => (
                  <Reveal as="li" className="sf-svc-package" key={pkg.name} delay={j * 90}>
                    <h4 className="sf-svc-package__name">{pkg.name}</h4>
                    <p className="sf-svc-package__price">{pkg.price}</p>
                    <p className="sf-svc-package__text">{pkg.text}</p>
                  </Reveal>
                ))}
              </ul>
              <Reveal as="p" className="sf-svc-service__note">
                {s.note}
              </Reveal>
              <Reveal className="sf-svc-service__includes" delay={90}>
                <p className="sf-svc-service__includes-label">{s.includesLabel}</p>
                <ul className="sf-svc-service__list">
                  {s.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="sf-svc-service__enquiry">
                <Link className="sf-btn" href="/contact">
                  Enquire About This Service
                  <span className="sf-sr-only"> — {s.title}</span>
                  <span aria-hidden="true"> &#8599;</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
