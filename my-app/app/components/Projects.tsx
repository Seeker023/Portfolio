"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "KrishMart",
    description:
      "Built in a 24-hour hackathon, KrishMart is a comprehensive agriculture-tech platform that delivers real-time crop data across regions and states. It aggregates live market prices, visualizes trends through interactive graphs, and provides predictive analytics to help farmers make informed decisions. The platform also curates all relevant government schemes related to agriculture and offers personalized recommendations based on user preferences and location.",
    tags: ["Hackathon", "Real-Time Data", "Analytics", "Personalization", "AgriTech"],
    color: "from-emerald-500 to-teal-600",
    icon: "🌾",
    badge: "🏆 24hr Hackathon",
  },
  {
    title: "SleepSync",
    description:
      "An Android application developed during a hackathon using Android Studio, SleepSync is designed to improve users' digital well-being. It monitors sleep quality and mental stress levels, then provides actionable guidance based on medically approved methods. The app combats late-night scrolling, unhealthy screen exposure, and other screen-related habits through smart notifications, usage tracking, and personalized wellness routines.",
    tags: ["Android Studio", "Health Tech", "Sleep Tracking", "Mental Wellness"],
    color: "from-indigo-500 to-purple-600",
    icon: "🌙",
    badge: "🏆 Hackathon Project",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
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
            Portfolio
          </p>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${
              visible ? "animate-fade-in-up delay-100" : "opacity-0"
            }`}
          >
            Featured{" "}
            <span className="gradient-text">Projects</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Project Cards — stacked for emphasis */}
        <div className="space-y-10 max-w-4xl mx-auto">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`glass-card glow group overflow-hidden ${
                visible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.2 + i * 0.2}s` }}
            >
              <div className="md:flex">
                {/* Gradient side panel */}
                <div
                  className={`md:w-72 shrink-0 h-56 md:h-auto bg-gradient-to-br ${project.color} flex flex-col items-center justify-center relative overflow-hidden`}
                >
                  <span className="text-7xl group-hover:scale-125 transition-transform duration-500">
                    {project.icon}
                  </span>
                  {/* Badge */}
                  <span className="mt-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">
                    {project.badge}
                  </span>
                  {/* Overlay pattern */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-light transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-surface border border-border text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    <a
                      href="#"
                      className="text-sm font-medium text-accent-light hover:text-accent transition-colors inline-flex items-center gap-1.5"
                    >
                      View Details
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                        />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="text-sm font-medium text-text-secondary hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                    >
                      Source Code
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
