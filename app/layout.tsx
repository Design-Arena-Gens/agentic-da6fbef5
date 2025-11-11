import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Integra??o entre Judici?rio e Advocacia com IA',
  description: 'Apresenta??o sobre possibilidades de integra??o entre o Poder Judici?rio e a advocacia por meio de IA.',
  metadataBase: new URL('https://agentic-da6fbef5.vercel.app'),
  openGraph: {
    title: 'Integra??o entre Judici?rio e Advocacia com IA',
    description: 'Apresenta??o sobre integra??o com IA para acelerar justi?a e aumentar efici?ncia.',
    url: 'https://agentic-da6fbef5.vercel.app',
    siteName: 'IA no Judici?rio',
    locale: 'pt_BR',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        {children}
      </body>
    </html>
  );
}
