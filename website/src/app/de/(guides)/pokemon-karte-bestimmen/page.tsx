import { FeatureGuide } from '@/components/info/FeatureGuide';
import { GuideJsonLd, guideMetadata } from '@/components/info/GuideHead';

export const metadata = guideMetadata('identify', 'de');
export default function Page() {
  return (
    <>
      <GuideJsonLd id="identify" locale="de" />
      <FeatureGuide id="identify" />
    </>
  );
}
