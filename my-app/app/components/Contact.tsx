"use client";

import { useEffect, useRef, useState, FormEvent } from "react";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
      label: "Email",
      value: "ombhushan512@gmail.com",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
      label: "Location",
      value: "Phagwara Punjab 144411 India",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: "Availability",
      value: "Mon – Fri, 9am – 6pm",
    },
  ];

  return (
    <section
      id="contact"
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
            Contact
          </p>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${
              visible ? "animate-fade-in-up delay-100" : "opacity-0"
            }`}
          >
            Let&apos;s{" "}
            <span className="gradient-text">Connect</span>
          </h2>
          <div className="section-divider" />
          <p
            className={`text-text-secondary max-w-lg mx-auto ${
              visible ? "animate-fade-in-up delay-200" : "opacity-0"
            }`}
          >
            Have a project in mind or want to collaborate? I&apos;d love to hear from
            you. Drop me a message and I&apos;ll get back to you shortly.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div
            className={`md:col-span-2 space-y-6 ${
              visible ? "animate-fade-in-left delay-300" : "opacity-0"
            }`}
          >
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="glass-card p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent-light shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm text-text-secondary">{item.label}</p>
                  <p className="font-medium text-sm">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {[
                { name: "GitHub", url: "https://github.com/Seeker023" },
                { name: "LinkedIn", url: "https://www.linkedin.com/in/om-bhushan-60058037a/" }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-accent-light hover:border-accent/30 transition-all duration-300 hover:-translate-y-1"
                  title={social.name}
                >
                  <span className="text-xs font-bold">
                    {social.name.charAt(0)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className={`md:col-span-3 glass-card p-6 md:p-8 space-y-5 ${
              visible ? "animate-fade-in-right delay-300" : "opacity-0"
            }`}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2 text-text-secondary"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-border text-foreground placeholder:text-[#555] focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2 text-text-secondary"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-border text-foreground placeholder:text-[#555] focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium mb-2 text-text-secondary"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="Project Inquiry"
                required
                className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-border text-foreground placeholder:text-[#555] focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2 text-text-secondary"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-border text-foreground placeholder:text-[#555] focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all resize-none text-sm"
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full justify-center"
            >
              <span>
                {submitted ? "✓ Message Sent!" : "Send Message"}
              </span>
              {!submitted && (
                <svg
                  className="w-4 h-4 relative z-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
