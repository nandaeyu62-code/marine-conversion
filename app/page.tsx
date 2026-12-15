import type { Metadata } from 'next';
import Home from './Home';
import { siteName, siteUrl } from './site';

const title = '마린컨버전 | 부산·경남·울산 중고어선 매매·리뉴얼';
const description = '마린컨버전에서 중고어선 매물과 구매·판매 사전 상담 방법을 확인하세요. 경남 양산 사무실 오픈을 준비하며 어선 도색·수리·복원과 FRP 자원순환 사업을 소개합니다.';
const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const naver = process.env.NAVER_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title, description,
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
  verification: {
    ...(google && { google }),
    ...(naver && { other: { 'naver-site-verification': naver } }),
  },
  openGraph: {
    title, description, siteName, url: siteUrl,
    locale: 'ko_KR', type: 'website',
    images: [{ url: '/images/harbor.jpg', alt: '국내 어항에 정박한 어선들' }],
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: siteName, alternateName: 'Marine Conversion',
      url: siteUrl, inLanguage: 'ko-KR', publisher: { '@id': siteUrl + '#organization' } },
    { '@type': 'Organization', '@id': siteUrl + '#organization',
      name: siteName, alternateName: 'Marine Conversion', url: siteUrl,
      email: 'psy7788@nate.com', faxNumber: '+82-508-911-7369',
      address: { '@type': 'PostalAddress', addressCountry: 'KR', addressRegion: '경상남도',
        addressLocality: '양산시', streetAddress: '평산10길 15' } },
  ],
};

export default function Page() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <Home />
  </>;
}
