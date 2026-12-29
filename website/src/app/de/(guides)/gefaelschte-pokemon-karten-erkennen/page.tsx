import { FeatureGuide } from '@/components/info/FeatureGuide';
import { GuideJsonLd, guideMetadata } from '@/components/info/GuideHead';

export const metadata = guideMetadata('fakes', 'de');
export default function Page() {
  return (
    <>
      <GuideJsonLd id="fakes" locale="de" />
      <FeatureGuide id="fakes" />
    </>
  );
}
