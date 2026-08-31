import React from 'react';
import Header from './components/Header';
import About from './components/About';
// import Skills from './components/Skills';
import Projects from './components/Projects';
import WorkHistory from './components/WorkHistory';
import Education from './components/Education';
import SidebarIllustration from './components/SidebarIllustration';

import { skills, projects, experiences, education } from './data/portfolioData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#121212] text-zinc-300 font-sans p-6 md:p-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        
        {/* MAIN CONTENT AREA: ปรับระยะห่างระหว่าง Section จาก space-y-12 เหลือ space-y-6 หรือ space-y-8 */}
        <main className="lg:col-span-7 space-y-6">
          <Header />
          <About />
          {/* <Skills skills={skills} /> */}
          
          <section className="space-y-8 pt-4">
            <h2 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">Projects & Experience</h2>
            <Projects projects={projects} />
            <WorkHistory experiences={experiences} />
            <Education education={education} />
          </section>
        </main>

        {/* ILLUSTRATION PANEL */}
        <SidebarIllustration />

      </div>
    </div>
  );
}