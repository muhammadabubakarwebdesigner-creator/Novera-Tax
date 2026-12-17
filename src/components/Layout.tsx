import {ReactNode, useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {Header} from './Header';
import {Footer} from './Footer';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({children}: LayoutProps) {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
        return;
      }
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#202923]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
