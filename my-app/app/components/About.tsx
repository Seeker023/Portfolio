"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: "1st", label: "Year B.Tech" },
    { value: "2+", label: "Hackathons Won" },
    { value: "5+", label: "Projects Built" },
    { value: "24h", label: "Fastest Ship" },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 md:py-36"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className={`text-accent font-mono text-sm tracking-widest uppercase mb-3 ${
              visible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            About Me
          </p>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${
              visible ? "animate-fade-in-up delay-100" : "opacity-0"
            }`}
          >
            Turning ideas into{" "}
            <span className="gradient-text">reality</span>
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image / Visual */}
          <div
            className={`relative ${
              visible ? "animate-fade-in-left delay-200" : "opacity-0"
            }`}
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative border */}
              <div className="absolute inset-0 rounded-2xl border border-border" />
              <div
                className="absolute inset-4 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(168,85,247,0.05))",
                }}
              />
              {/* Placeholder avatar */}
              <div className="absolute inset-8 rounded-xl bg-surface border border-border flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center">
                    <span className="text-5xl font-bold text-white">OB</span>
                  </div>
                  <p className="text-sm text-text-secondary">Om Bhushan</p>
                </div>
              </div>
              {/* Floating decorative elements */}
              <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-accent animate-pulse-glow" />
              <div className="absolute -bottom-3 -left-3 w-4 h-4 rounded-full bg-purple-500 animate-pulse" />
            </div>
          </div>

          {/* Text Content */}
          <div
            className={`${
              visible ? "animate-fade-in-right delay-300" : "opacity-0"
            }`}
          >
            <p className="text-text-secondary leading-relaxed mb-6 text-lg">
              I&apos;m <span className="text-foreground font-medium">Om</span>, 
              a first-year B.Tech student with a passion for building impactful 
              technology. I thrive in high-pressure environments like hackathons, 
              where I turn ambitious ideas into working products within hours.
            </p>
            <p className="text-text-secondary leading-relaxed mb-8">
              From developing an agriculture-tech platform with real-time crop 
              analytics to building a health-focused Android app for better sleep 
              habits — I love solving real-world problems through code. I&apos;m always 
              exploring new technologies, pushing my limits, and looking for the 
              next big challenge.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="glass-card p-4 text-center"
                  style={{ animationDelay: `${0.4 + i * 0.1}s` }}
                >
                  <div className="text-2xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-secondary mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
