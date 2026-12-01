import { Header } from '../header';
import { Footer } from '../footer';
import { TopBar } from '../top-bar';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
