import type { ReactElement, ReactNode } from 'react';
import Link from 'next/link';
import type { Head, Plate } from '@/content/seed';
import { Headed } from './HomeSections';
import { HeaderSentinel } from './PageTitle';
import Picture from './Picture';

export default function CollectionHero({ label, title, subtitle, intro, image, cta }: {
  label?: string;
  title: Head | ReactElement;
  subtitle?: ReactNode;
  intro: string;
  image: Plate;
  cta?: { label: string; href: string };
}) {
  return (
    <>
      <section className="sf-svc-hero sf-collection-hero">
        <figure className="sf-svc-hero__media">
          <Picture plate={image} loading="eager" />
        </figure>
        <div className="sf-container">
          {label && <p className="sf-collection-hero__label">{label}</p>}
          <h1 className="sf-svc-hero__title">{Array.isArray(title) ? <Headed head={title} /> : title}</h1>
          {subtitle && <p className="sf-collection-hero__subtitle">{subtitle}</p>}
          <div className="sf-svc-hero__body">
            <p className="sf-svc-hero__text">{intro}</p>
            {cta && (
              <Link className="sf-service-block__more" href={cta.href}>
                {cta.label} <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>
        </div>
      </section>
      <HeaderSentinel />
    </>
  );
}
