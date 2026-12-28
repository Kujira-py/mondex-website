import { FeatureGuide } from '@/components/info/FeatureGuide';
import { GuideJsonLd, guideMetadata } from '@/components/info/GuideHead';

export const metadata = guideMetadata('editions', 'en');
export default function Page() {
  return (
    <>
      <GuideJsonLd id="editions" locale="en" />
      <FeatureGuide id="editions" />
    </>
  );
}
