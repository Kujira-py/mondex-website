import { FeatureGuide } from '@/components/info/FeatureGuide';
import { GuideJsonLd, guideMetadata } from '@/components/info/GuideHead';

export const metadata = guideMetadata('japanese', 'en');
export default function Page() {
  return (
    <>
      <GuideJsonLd id="japanese" locale="en" />
      <FeatureGuide id="japanese" />
    </>
  );
}
