import { FeatureGuide } from '@/components/info/FeatureGuide';
import { GuideJsonLd, guideMetadata } from '@/components/info/GuideHead';

export const metadata = guideMetadata('japanese', 'de');
export default function Page() {
  return (
    <>
      <GuideJsonLd id="japanese" locale="de" />
      <FeatureGuide id="japanese" />
    </>
  );
}
