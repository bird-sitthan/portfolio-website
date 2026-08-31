import React from 'react';
import Toggle from './Toggle'; // เช็ก Path ให้ถูกต้อง เช่น './Toggle' หรือ '../Toggle'

export default function About({ isLong, setIsLong }) {
  return (
    <section id="about" className="space-y-4">
      {/* ส่วนหัวข้อ ABOUT และปุ่ม Toggle */}
      <div className="flex justify-between items-center">
        <h2 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">About</h2>
        <Toggle isLong={isLong} setIsLong={setIsLong} />
      </div>

      {/* ย่อหน้าที่ 1: แสดงเสมอ */}
      <p className="leading-relaxed text-zinc-300 text-sm md:text-base">
        I am an aspiring <strong className="text-white font-medium">Full-Stack Developer</strong> with a strong foundation in digital marketing, content strategy, and cross-cultural communication. Currently honing my technical skills at <strong className="text-white font-medium">Generation Thailand’s Junior Software Developer Bootcamp</strong>, I focus on building modern web applications using JavaScript, React, Node.js, Express, and MongoDB.
      </p>

      {/* ย่อหน้าที่ 2: แสดงเสมอ */}
      <p className="leading-relaxed text-zinc-300 text-sm md:text-base">
        My journey is driven by continuous learning and execution—from scaling digital content and executing SEO campaigns to developing full-stack web solutions. I bring a unique combination of user-centric thinking, analytical problem-solving, and web development to build functional, high-performing digital products.
      </p>
    </section>
  );
}