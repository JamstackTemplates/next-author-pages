import type { Metadata } from 'next';
import { business, useDemoArtwork } from '../content/business';
import { absoluteUrl } from './paths';
import { site } from './site';

export function pageMetadata(path: string, title?: string, description = business.description): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = title ? `${title} — ${business.name}` : business.name;
  const image = useDemoArtwork
    ? { file: 'og.png', width: 1200, height: 630, alt: `${business.name} and the featured book jacket on the proof desk` }
    : { file: 'proof-desk-light.webp', width: 1376, height: 768, alt: 'An illustrated book and manuscript on a proof desk' };
  const images = site.url ? [{ url: `${site.url}/${image.file}`, width: image.width, height: image.height, alt: image.alt }] : undefined;
  return {
    title: title ?? { absolute: business.name },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: business.name, title: socialTitle, description, url, images },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images },
  };
}
