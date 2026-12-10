import React, { useLayoutEffect, useRef, useState } from 'react';
import Header from './components/Header';
import NavMenu from './components/NavMenu';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import WorkHistory from './components/WorkHistory';
import Education from './components/Education';
import SidebarIllustration from './components/SidebarIllustration';

import { skills, projects, experiences, education } from './data/portfolioData';

export default function App() {
  const [isLong, setIsLong] = useState(false);
  const [revealId, setRevealId] = useState(0);
  const mainRef = useRef(null);
  const scanLineRef = useRef(null);

  // เปลี่ยนโหมด: ถ้ากดจาก Default ไป Long ให้เริ่มเอฟเฟกต์เส้นสีเขียว
  const changeMode = (nextIsLong) => {
    if (nextIsLong && !isLong) setRevealId((n) => n + 1);
    setIsLong(nextIsLong);
  };

  // เอฟเฟกต์โหมด Long: เส้นสีเขียววิ่งจากบนลงล่าง แล้วรายการที่เพิ่มมาค่อยๆ โผล่หลังเส้นวิ่งผ่าน
  useLayoutEffect(() => {
    const main = mainRef.current;
    const line = scanLineRef.current;
    if (!revealId || !isLong || !main || !line || !main.animate) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mainTop = main.getBoundingClientRect().top;
    const height = main.offsetHeight;
    // เริ่มเส้นจากปุ่ม Default/Long ลงไป เพราะเนื้อหาด้านบนไม่เปลี่ยน
    const about = main.querySelector('#about');
    const startY = about ? about.getBoundingClientRect().top - mainTop : 0;
    const distance = Math.max(1, height - startY);
    const duration = Math.min(3200, Math.max(1600, distance * 1.07));
    const animations = [];

    animations.push(
      line.animate(
        [
          { transform: `translateY(${startY}px)`, opacity: 0 },
          { opacity: 1, offset: 0.05 },
          { opacity: 1, offset: 0.95 },
          { transform: `translateY(${height - 2}px)`, opacity: 0 },
        ],
        { duration, easing: 'linear' }
      )
    );

    main.querySelectorAll('[data-long-only]').forEach((el) => {
      const top = el.getBoundingClientRect().top - mainTop;
      const delay = Math.max(0, ((top - startY) / distance) * duration) + 80;
      animations.push(
        el.animate(
          [
            { opacity: 0, transform: 'translateY(12px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 500, delay, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' }
        )
      );
    });

    return () => animations.forEach((a) => a.cancel());
  }, [revealId, isLong]);

  return (
    <div className="min-h-screen bg-[#121212] text-zinc-300 font-sans px-4 py-8 sm:px-8 sm:py-12 md:p-12 relative">
      <div className="max-w-5xl mx-auto relative">
        
        {/* NavMenu แสดงเฉพาะหน้าจอขนาดใหญ่ (xl ขึ้นไป) */}
        {isLong && <NavMenu />}

        {/* ปรับ Grid: 1 Column บนจอเล็ก (sm/md) และ 12 Columns บนจอใหญ่ (lg ขึ้นไป) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* MAIN CONTENT AREA */}
          <main ref={mainRef} className="relative lg:col-span-7 space-y-6 w-full max-w-2xl mx-auto lg:max-w-none">
            {/* เส้นสีเขียวสำหรับเอฟเฟกต์ตอนกด Long */}
            <div
              ref={scanLineRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[2px] opacity-0 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_2px_rgba(52,211,153,0.5)]"
            />
            <Header />
            
            <About isLong={isLong} setIsLong={changeMode} />
            
            <Skills skills={skills} />
            
            <section className="space-y-8 pt-4">
              <Projects projects={projects} isLong={isLong} />
              
              <WorkHistory experiences={experiences} isLong={isLong} />
              
              <Education education={education} isLong={isLong} />
            </section>
          </main>

          {/* ILLUSTRATION PANEL: ซ่อนในจอเล็ก แสดงเฉพาะ lg ขึ้นไป */}
          <aside className="hidden lg:block lg:col-span-5 sticky top-12 self-start">
            <SidebarIllustration />
          </aside>

        </div>
      </div>
    </div>
  );
}