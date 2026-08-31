import React from 'react';

export default function NavMenu() {
  const navItems = [
    { name: 'CONTACT', href: '#header' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SKILLS & STACK', href: '#skills' },
    { name: 'FEATURED PROJECTS', href: '#projects' },
    { name: 'WORK HISTORY', href: '#work-history' },
    { name: 'EDUCATION', href: '#education' },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <nav className="hidden xl:block fixed top-[32rem] left-[calc(50%-47rem)] space-y-6 z-30">
      <div className="space-y-6">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="group flex items-center gap-4 text-xs tracking-widest text-zinc-400 hover:text-white transition-all w-fit"
          >
            <span className="w-8 h-[1px] bg-zinc-600 group-hover:w-14 group-hover:bg-white transition-all duration-300" />
            <span className="font-semibold">{item.name}</span>
          </a>
        ))}
      </div>

      <div className="pt-8">
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-3 text-xs tracking-widest text-zinc-500 hover:text-white transition-all cursor-pointer"
        >
          <span className="text-sm group-hover:-translate-y-1 transition-transform duration-300">
            ↑
          </span>
          <span className="font-semibold uppercase">Back to Top</span>
        </button>
      </div>
    </nav>
  );
}