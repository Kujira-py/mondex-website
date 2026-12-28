import { FeatureGuide } from '@/components/info/FeatureGuide';
import { GuideJsonLd, guideMetadata } from '@/components/info/GuideHead';

export const metadata = guideMetadata('editions', 'de');
export default function Page() {
  return (
    <>
      <GuideJsonLd id="editions" locale="de" />
      <FeatureGuide id="editions" />
    </>
  );
}
