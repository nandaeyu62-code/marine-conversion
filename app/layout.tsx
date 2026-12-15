import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title: '마린컨버전 | 어선의 가치를 연결하다',description: '어선 매매 · 복원 · 자원순환. 부산·경남·울산에서 시작하는 마린컨버전. 현재 사업 준비 단계입니다.'};
export default function Layout({children}: {children: React.ReactNode}) {return <html lang="ko"><body>{children}</body></html>}
