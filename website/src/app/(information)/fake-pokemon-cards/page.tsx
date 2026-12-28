import { FeatureGuide } from '@/components/info/FeatureGuide';
import { GuideJsonLd, guideMetadata } from '@/components/info/GuideHead';

export const metadata = guideMetadata('fakes', 'en');
export default function Page() {
  return (
    <>
      <GuideJsonLd id="fakes" locale="en" />
      <FeatureGuide id="fakes" />
    </>
  );
}
