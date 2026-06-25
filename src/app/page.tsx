import { WaitlistForm } from "@/components/ui/waitlist-form";
import Link from "next/link";
import Image from "next/image";


function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function DiscordIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 7a9 9 0 0 0-12 0c-1.5 5-2 11-2 11s2 3 6 3c1 0 2-1 2-1l-2-2a7.4 7.4 0 0 1-5-1s6 4 12 4c1 0 2 1 2 1s1-1 2-1c4 0 6-3 6-3s-.5-6-2-11Z" />
      <path d="M9 13v-1" />
      <path d="M15 13v-1" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center selection:bg-lumina-purple selection:text-white">
      {/* Navigation */}
      <nav className="w-full max-w-7xl px-6 py-10 flex items-center justify-between relative z-10">
        <Link href="/" className="flex items-center gap-3 group">
          {/* Logo Container perfectly scaled for 1024x1024 padded image */}
          <div className="relative flex items-center justify-center overflow-hidden h-[28px] w-[36.5px] md:h-[32px] md:w-[41.5px] lg:h-[36px] lg:w-[47px]">
            <Image
              src="/website-navbar-logo.png"
              alt="LuminaNode Logo"
              width={1024}
              height={1024}
              priority
              quality={100}
              className="absolute max-w-none transition-transform duration-300 group-hover:scale-105"
              style={{
                height: '269.4%',
                width: 'auto',
                left: '50%',
                top: '50%',
                transform: 'translate(-48.14%, -44.62%)'
              }}
            />
          </div>
          <span className="font-semibold text-xl md:text-[22px] tracking-tight text-white">
            LuminaNode
          </span>
        </Link>
        <Link href="https://twitter.com/LuminaNode" target="_blank" className="text-[#888888] hover:text-white transition-colors">
          <TwitterIcon className="w-5 h-5" />
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="w-full max-w-7xl px-6 pt-32 pb-32 flex flex-col items-center text-center relative">
        {/* Soft Background Depth */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-lumina-gradient opacity-[0.03] blur-[120px] rounded-full pointer-events-none"></div>

        <p className="text-[12px] font-semibold tracking-[0.2em] text-[#00A0FF] mb-8 uppercase relative z-10">
          The Intelligent Workspace
        </p>
        <h1 className="text-5xl md:text-[5.5rem] font-semibold tracking-tighter leading-[1.05] mb-8 relative z-10 max-w-4xl">
          Think without friction.
        </h1>
        <p className="text-lg md:text-xl text-[#A0A0A0] max-w-2xl mb-14 leading-relaxed relative z-10">
          Your unified, intelligent workspace. Where notes, projects, and AI seamlessly connect.
        </p>
        
        <div className="relative z-10 mb-32 w-full flex justify-center">
          <WaitlistForm />
        </div>

        {/* Conceptual Workspace Preview */}
        <div className="w-full max-w-5xl aspect-[16/9] relative z-10 group select-none">
          {/* Connecting Spline Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1000 500" preserveAspectRatio="none">
            <path 
              d="M 250,250 C 400,250 400,150 500,150 C 600,150 600,350 750,350" 
              fill="none" 
              stroke="url(#glowGradient)" 
              strokeWidth="2" 
              className="opacity-20 group-hover:opacity-80 transition-opacity duration-1000"
            />
            <defs>
              <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00A0FF" />
                <stop offset="100%" stopColor="#6600FF" />
              </linearGradient>
            </defs>
          </svg>

          {/* Canvas Windows */}
          <div className="absolute inset-0 flex items-center justify-between px-[10%] pointer-events-none">
            {/* Window 1: Notes */}
            <div className="w-[24%] aspect-[3/4] bg-[#0A0A0A] border border-[rgba(255,255,255,0.08)] rounded-[2rem] shadow-2xl relative translate-y-8 z-10 backdrop-blur-xl flex flex-col p-6">
              <div className="w-12 h-12 rounded-full bg-[#111111] border border-[rgba(255,255,255,0.05)] mb-6 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[#00A0FF] opacity-50 shadow-[0_0_12px_#00A0FF]"></div>
              </div>
              <div className="w-3/4 h-3 bg-[#1A1A1A] rounded-full mb-4"></div>
              <div className="w-full h-2 bg-[#111111] rounded-full mb-3"></div>
              <div className="w-full h-2 bg-[#111111] rounded-full mb-3"></div>
              <div className="w-5/6 h-2 bg-[#111111] rounded-full mb-3"></div>
            </div>

            {/* Window 2: AI Core */}
            <div className="w-[28%] aspect-square bg-[#0A0A0A] border border-[rgba(255,255,255,0.12)] rounded-[2.5rem] shadow-2xl relative -translate-y-12 z-20 backdrop-blur-xl flex flex-col items-center justify-center p-6 group-hover:border-[rgba(255,255,255,0.2)] transition-colors duration-700">
              <div className="absolute inset-0 bg-lumina-gradient opacity-[0.03] rounded-[2.5rem]"></div>
              <div className="w-16 h-16 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center relative">
                 <div className="w-8 h-8 rounded-full bg-lumina-gradient blur-[8px] opacity-60"></div>
                 <div className="w-6 h-6 rounded-full bg-white absolute"></div>
              </div>
            </div>

            {/* Window 3: Projects */}
            <div className="w-[24%] aspect-[3/4] bg-[#0A0A0A] border border-[rgba(255,255,255,0.08)] rounded-[2rem] shadow-2xl relative translate-y-16 z-10 backdrop-blur-xl flex flex-col p-6">
              <div className="w-full h-8 border border-[rgba(255,255,255,0.05)] rounded-full mb-6"></div>
              <div className="w-full flex-1 border border-[rgba(255,255,255,0.05)] rounded-2xl p-4 flex flex-col gap-3">
                <div className="w-full h-8 bg-[#111111] rounded-xl"></div>
                <div className="w-full h-8 bg-[#111111] rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Coming */}
      <section className="w-full max-w-6xl px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: "Connected Knowledge", desc: "Your notes instantly link. Never lose an idea." },
            { title: "Native Intelligence", desc: "AI that anticipates your next move, not a chatbot." },
            { title: "Unified Workflow", desc: "From rough draft to final project in one space." },
            { title: "Absolute Focus", desc: "A quiet environment built for deep work." }
          ].map((item, i) => (
            <div key={i} className="group relative bg-[#0A0A0A] rounded-3xl p-12 transition-transform duration-500 hover:-translate-y-1">
              {/* Animated Hover Border Glow */}
              <div className="absolute inset-0 rounded-3xl bg-lumina-gradient opacity-0 group-hover:opacity-100 blur-[2px] transition-opacity duration-500 -z-10"></div>
              <div className="absolute inset-[1px] bg-[#0A0A0A] rounded-[23px] z-0"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-semibold tracking-tight mb-4 text-white">{item.title}</h3>
                <p className="text-[#A0A0A0] text-lg leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Development Progress */}
      <section className="w-full max-w-6xl px-6 py-32 flex flex-col md:flex-row gap-16 md:gap-32 border-t border-[rgba(255,255,255,0.08)]">
        <h2 className="text-3xl font-semibold tracking-tight">Development <br />Progress</h2>
        <ul className="flex flex-col gap-8 text-[#A0A0A0] text-sm uppercase tracking-[0.15em] font-medium">
          <li className="flex items-center gap-5 text-white">
            <div className="w-4 h-4 rounded-full bg-[#00A0FF] shadow-[0_0_12px_#00A0FF]"></div>
            Brand Identity
          </li>
          <li className="flex items-center gap-5 text-white">
            <div className="w-4 h-4 rounded-full bg-[#6600FF] shadow-[0_0_12px_#6600FF]"></div>
            Core Architecture
          </li>
          <li className="flex items-center gap-5 text-white">
            <div className="w-4 h-4 rounded-full border-[2px] border-white"></div>
            Interface Design
          </li>
          <li className="flex items-center gap-5">
            <div className="w-4 h-4 rounded-full border-[2px] border-[rgba(255,255,255,0.1)]"></div>
            Private Beta
          </li>
          <li className="flex items-center gap-5">
            <div className="w-4 h-4 rounded-full border-[2px] border-[rgba(255,255,255,0.1)]"></div>
            Public Launch
          </li>
        </ul>
      </section>

      {/* Final Ask */}
      <section className="w-full max-w-7xl px-6 py-40 flex flex-col items-center text-center border-t border-[rgba(255,255,255,0.08)]">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-12 max-w-2xl leading-[1.1]">
          The modern workspace is loud. <br />LuminaNode is quiet.
        </h2>
        <WaitlistForm />
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-[rgba(255,255,255,0.08)] bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6 text-[#666666]">
            <Link href="https://github.com/LuminaNode" target="_blank" className="hover:text-white transition-colors duration-300">
              <GithubIcon className="w-5 h-5" />
            </Link>
            <Link href="https://discord.gg/luminanode" target="_blank" className="hover:text-white transition-colors duration-300">
              <DiscordIcon className="w-5 h-5" />
            </Link>
            <Link href="https://instagram.com/LuminaNode" target="_blank" className="hover:text-white transition-colors duration-300">
              <InstagramIcon className="w-5 h-5" />
            </Link>
            <Link href="https://twitter.com/LuminaNode" target="_blank" className="hover:text-white transition-colors duration-300">
              <TwitterIcon className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-sm text-[#666666] font-medium tracking-wide">© 2026 LuminaNode</p>
        </div>
      </footer>
    </main>
  );
}
