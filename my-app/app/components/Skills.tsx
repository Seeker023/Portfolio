"use client";

import { useEffect, useRef, useState } from "react";

interface Skill {
  name: string;
  level: number;
  icon: string;
}

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 92, icon: "⚛️" },
      { name: "TypeScript", level: 88, icon: "🔷" },
      { name: "Tailwind CSS", level: 95, icon: "🎨" },
      { name: "HTML / CSS", level: 96, icon: "🌐" },
    ] as Skill[],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85, icon: "🟢" },
      { name: "Python", level: 80, icon: "🐍" },
      { name: "PostgreSQL", level: 78, icon: "🐘" },
      { name: "REST / GraphQL", level: 82, icon: "🔗" },
    ] as Skill[],
  },
  {
    title: "Tools & Other",
    skills: [
      { name: "Git / GitHub", level: 90, icon: "🔧" },
      { name: "Docker", level: 72, icon: "🐳" },
      { name: "Figma", level: 75, icon: "🎯" },
      { name: "CI/CD", level: 70, icon: "🚀" },
    ] as Skill[],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-28 md:py-36"
    >
      {/* Subtle background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className={`text-accent font-mono text-sm tracking-widest uppercase mb-3 ${
              visible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            Skills & Expertise
          </p>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${
              visible ? "animate-fade-in-up delay-100" : "opacity-0"
            }`}
          >
            My{" "}
            <span className="gradient-text">Toolbox</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Skill Groups */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, gi) => (
            <div
              key={group.title}
              className={`glass-card glow p-6 ${
                visible
                  ? "animate-fade-in-up"
                  : "opacity-0"
              }`}
              style={{ animationDelay: `${0.2 + gi * 0.15}s` }}
            >
              <h3 className="text-lg font-semibold mb-6 gradient-text">
                {group.title}
              </h3>

              <div className="space-y-5">
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <span>{skill.icon}</span>
                        {skill.name}
                      </span>
                      <span className="text-xs text-text-secondary font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{
                          width: visible ? `${skill.level}%` : "0%",
                          transitionDelay: `${0.5 + gi * 0.2 + si * 0.1}s`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
