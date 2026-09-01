import React, { useState } from 'react';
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

  return (
    <div className="min-h-screen bg-[#121212] text-zinc-300 font-sans px-4 py-8 sm:px-8 sm:py-12 md:p-12 relative">
      <div className="max-w-5xl mx-auto relative">
        
        {/* NavMenu แสดงเฉพาะหน้าจอขนาดใหญ่ (xl ขึ้นไป) */}
        {isLong && <NavMenu />}

        {/* ปรับ Grid: 1 Column บนจอเล็ก (sm/md) และ 12 Columns บนจอใหญ่ (lg ขึ้นไป) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* MAIN CONTENT AREA */}
          <main className="lg:col-span-7 space-y-6 w-full max-w-2xl mx-auto lg:max-w-none">
            <Header />
            
            <About isLong={isLong} setIsLong={setIsLong} />
            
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