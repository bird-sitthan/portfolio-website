import React from 'react';

export default function Skills({ skills }) {
  return (
    /* ใส่ id="skills" ตรงนี้เพื่อให้ Navbar ลิงก์มาได้ถูกต้อง */
    <section id="skills" className="space-y-4">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
        Skills & Stack
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-xs text-zinc-300 font-mono"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}