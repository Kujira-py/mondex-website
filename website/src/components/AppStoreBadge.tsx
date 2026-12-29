import { appStoreUrl } from '@/lib/app-store';

/** Apple's own badge artwork, unchanged (public/assets/badges/). Apple asks for
 * at least 40 px height and a quarter of that as clear space around it. */
export function AppStoreBadge({
  locale,
  placement,
  className,
}: {
  locale: 'en' | 'de';
  placement: string;
  className?: string;
}) {
  return (
    <a className={className} href={appStoreUrl(locale, placement)}>
      <img
        src={`/assets/badges/app-store-${locale}.svg`}
        alt={locale === 'de' ? 'Laden im App Store' : 'Download on the App Store'}
        width={162}
        height={54}
        // The first screen's button: it comes with the page, not after the cards and scripts.
        fetchPriority="high"
      />
    </a>
  );
}
