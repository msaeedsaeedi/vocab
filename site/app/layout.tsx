import type { Metadata } from 'next';
import './styles.css';
import { Footer, Nav } from './components/SiteChrome';
import { StructuredData } from './components/StructuredData';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vocab.example'),
  title: { default: 'Vocab — language that grows with you', template: '%s — Vocab' },
  description: 'Calm, offline-first language learning that fits around your attention.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Vocab', title: 'Vocab — language that grows with you', description: 'A quiet learning system for sharper language.' },
  twitter: { card: 'summary_large_image', title: 'Vocab — language that grows with you', description: 'A quiet learning system for sharper language.' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StructuredData data={{'@context':'https://schema.org','@graph':[{'@type':'Organization','name':'Vocab','url':'https://vocab.example/'},{'@type':'WebSite','name':'Vocab','url':'https://vocab.example/'},{'@type':'SoftwareApplication','name':'Vocab','applicationCategory':'EducationalApplication','operatingSystem':'Desktop, Mobile'}]}}/><Nav />{children}<Footer /></body></html>;
}
