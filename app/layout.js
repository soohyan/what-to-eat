import './globals.css';
import Header from '@/components/Header';
import { FavoritesProvider } from '@/contexts/FavoritesContext';

export const metadata = {
  title: '오늘 뭐 먹지?',
  description: '요리 초보를 위한 간단 레시피 모음',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <FavoritesProvider>
          <Header />

          <main className="main-content">
            {children}
          </main>

          <footer className="site-footer">
            오늘의 한 끼를 쉽게, 오늘 뭐 먹지?
          </footer>
        </FavoritesProvider>
      </body>
    </html>
  );
}