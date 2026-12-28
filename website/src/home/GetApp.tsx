import { AppStoreBadge } from '@/components/AppStoreBadge';
import type { HomeCopy } from './copy';

/** Apple's badge; on a computer also a QR code, because the app installs on the phone. */
export function GetApp({
  store,
  locale,
  placement,
  dark = false,
}: {
  store: HomeCopy['store'];
  locale: 'en' | 'de';
  placement: string;
  dark?: boolean;
}) {
  return (
    <div className={`mx-store ${dark ? 'is-dark' : ''}`}>
      <div className="mx-store-row">
        <AppStoreBadge className="mx-badge" locale={locale} placement={placement} />
        <span className="mx-qr">
          <img src="/assets/app-store-qr.svg" alt={store.qrAlt} width={84} height={84} />
          <span>{store.qr}</span>
        </span>
      </div>
      <p className="mx-store-note">
        {store.note[0]}
        <small>{store.note[1]}</small>
      </p>
    </div>
  );
}
