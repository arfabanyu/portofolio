import { Button } from '@/components/ui/button';
import { navbarLinks } from '@/data/navbar';
import { cn } from '@/lib/utils';
import React, { useEffect, useState } from 'react';

const Navbar = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const updateScroll = () => setScrollY(window.scrollY);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    const hash = href.substring(href.indexOf('#'));
    const target = document.querySelector(hash);

    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.pushState(null, '', href);
  };

  return (
    <nav
      aria-label='Main navigation'
      className={cn(
        'w-fit rounded-xl fixed top-0 left-1/2 -translate-x-1/2 z-50 text-sky-950',
        'transition-all md:duration-500 mx-auto p-2 md:p-4 mt-4',
        'bg-transparent border border-sky-950/0',
        scrollY > 50 && 'bg-sky-900/75 backdrop-blur border-sky-900 text-white',
      )}
    >
      <div className='flex gap-1 md:gap-3 max-w-7xl w-fit mx-auto'>
        {navbarLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(event) => scrollToSection(event, link.href)}
          >
            <Button variant='ghost' className='hover:bg-sky-950/50'>
              <span className='hidden md:inline'>{link.text}</span>
              <link.icon className='md:hidden' />
            </Button>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
