import { AppStoreBadge } from '@/components/AppStoreBadge';
import { AndroidList } from '@/components/AndroidList';
import type { HomeCopy } from './copy';

/** Apple's badge and what the app costs; on a computer also a QR code,
    because the app installs on the phone. */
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
      <AndroidList locale={locale} placement={placement} dark={dark}>
        <div className="mx-store-row">
          <AppStoreBadge className="mx-badge" locale={locale} placement={placement} />
          <span className="mx-qr">
            <img
              src="/assets/app-store-qr.svg"
              alt={store.qrAlt}
              width={84}
              height={84}
              loading="lazy"
            />
            <span>{store.qr}</span>
          </span>
        </div>
        <p className="mx-store-note">
          <span>{store.note[0]}</span> <span>{store.note[1]}</span>
        </p>
      </AndroidList>
    </div>
  );
}
