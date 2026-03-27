/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter, 
  ArrowRight, 
  Play, 
  Music, 
  Camera, 
  Mail, 
  Menu, 
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

// --- Types ---
interface NavItem {
  label: string;
  href: string;
}

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link: string;
}

// --- Constants ---
const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Connect', href: '#connect' },
];

const PROJECTS: Project[] = [
  { id: 1, title: 'Cinematic Journeys', category: 'Vlog', image: 'https://picsum.photos/seed/vlog1/800/600', link: '#' },
  { id: 2, title: 'Acoustic Sessions', category: 'Music', image: 'https://picsum.photos/seed/music1/800/600', link: '#' },
  { id: 3, title: 'Urban Stories', category: 'Photography', image: 'https://picsum.photos/seed/photo1/800/600', link: '#' },
  { id: 4, title: 'Digital Art Series', category: 'Design', image: 'https://picsum.photos/seed/art1/800/600', link: '#' },
  { id: 5, title: 'Life in Motion', category: 'Vlog', image: 'https://picsum.photos/seed/vlog2/800/600', link: '#' },
  { id: 6, title: 'Melodic Echoes', category: 'Music', image: 'https://picsum.photos/seed/music2/800/600', link: '#' },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter text-white"
        >
          SNIGDHANEEL<span className="text-orange-500">.</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {NAV_ITEMS.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors"
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {NAV_ITEMS.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-medium text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/hero/1920/1080?grayscale" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 mb-6 border border-white/20 rounded-full text-[10px] uppercase tracking-[0.3em] text-white/60">
            Digital Creator & Musician
          </span>
          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-8 leading-[0.9]">
            SNIGDHANEEL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
              MISRA
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-10 font-light leading-relaxed">
            Crafting immersive digital experiences through music, visual storytelling, and creative exploration.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#work"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-black font-semibold rounded-full flex items-center gap-2 group"
            >
              Explore My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="https://www.facebook.com/snigdhaneel.misra.5"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-colors"
            >
              Follow on Facebook
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-white/40 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

const LatestRelease = () => {
  return (
    <section className="py-20 bg-zinc-900 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-black rounded-[2rem] p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12 border border-white/10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 blur-[120px] -mr-48 -mt-48" />
          
          <div className="relative w-full lg:w-1/3 aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/album/600/600" 
              alt="Latest Release Cover" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group cursor-pointer">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black"
              >
                <Play fill="currentColor" className="ml-1" />
              </motion.div>
            </div>
          </div>

          <div className="flex-1 text-center lg:text-left">
            <span className="text-orange-500 font-mono text-xs uppercase tracking-widest mb-4 block">New Single Out Now</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Echoes of the Night</h2>
            <p className="text-white/60 text-lg mb-8 max-w-xl">
              An immersive sonic journey blending traditional melodies with modern electronic textures. Experience the latest evolution in my musical exploration.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-colors flex items-center gap-2">
                <Music className="w-4 h-4" /> Listen on Spotify
              </button>
              <button className="px-8 py-3 bg-zinc-800 text-white font-bold rounded-full hover:bg-zinc-700 transition-colors border border-white/10">
                Watch Music Video
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WorkSection = () => {
  return (
    <section id="work" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Selected Works</h2>
            <p className="text-white/50 max-w-md">A curated collection of my most impactful digital creations and musical projects.</p>
          </div>
          <div className="flex gap-4">
            <button className="p-3 border border-white/10 rounded-full hover:bg-white/5 transition-colors">
              <ChevronRight className="rotate-180" />
            </button>
            <button className="p-3 border border-white/10 rounded-full hover:bg-white/5 transition-colors">
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xs uppercase tracking-widest text-orange-500 font-semibold mb-2 block">{project.category}</span>
                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                <a href={project.link} className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                  View Project <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-zinc-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-3xl overflow-hidden aspect-square"
            >
              <img 
                src="https://picsum.photos/seed/snigdhaneel/800/800" 
                alt="Snigdhaneel Misra" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-500/20 blur-[100px] rounded-full" />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-red-500/10 blur-[100px] rounded-full" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-orange-500 font-mono text-sm tracking-tighter mb-4 block">01. THE CREATOR</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Beyond the Screen.</h2>
            <div className="space-y-6 text-lg text-white/60 font-light leading-relaxed">
              <p>
                I am Snigdhaneel Misra, a digital creator driven by the intersection of art and technology. My journey began with a simple camera and a passion for music, which has now evolved into a platform for storytelling that resonates with thousands.
              </p>
              <p>
                Whether I'm composing a new melody or editing a cinematic vlog, my goal remains the same: to create content that inspires, entertains, and connects people across the globe.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">4.7K+</h4>
                <p className="text-sm text-white/40 uppercase tracking-widest">Followers</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">100+</h4>
                <p className="text-sm text-white/40 uppercase tracking-widest">Projects</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ConnectSection = () => {
  return (
    <section id="connect" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-12">Let's Create <br /> Something Great.</h2>
          
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <SocialLink icon={<Facebook />} href="https://www.facebook.com/snigdhaneel.misra.5" label="Facebook" />
            <SocialLink icon={<Instagram />} href="#" label="Instagram" />
            <SocialLink icon={<Youtube />} href="#" label="YouTube" />
            <SocialLink icon={<Twitter />} href="#" label="Twitter" />
          </div>

          <div className="max-w-xl mx-auto bg-zinc-900/50 p-8 rounded-3xl border border-white/5 backdrop-blur-sm">
            <h3 className="text-xl font-semibold mb-6">Stay Updated</h3>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-black/50 border border-white/10 rounded-full px-6 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-colors">
                Join
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SocialLink = ({ icon, href, label }: { icon: React.ReactNode, href: string, label: string }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -5, scale: 1.1 }}
    className="flex items-center gap-3 px-6 py-3 bg-zinc-900 rounded-full border border-white/5 hover:bg-zinc-800 transition-colors group"
  >
    <span className="text-white/60 group-hover:text-orange-500 transition-colors">{icon}</span>
    <span className="text-sm font-medium tracking-wide">{label}</span>
  </motion.a>
);

const Footer = () => (
  <footer className="py-12 bg-black border-t border-white/5 text-white/40">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-sm font-mono uppercase tracking-widest">
        © 2026 SNIGDHANEEL MISRA
      </div>
      <div className="flex gap-8 text-xs uppercase tracking-widest">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
      <div className="flex items-center gap-2 text-xs">
        Built for <span className="text-white">Digital Creators</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-black min-h-screen font-sans selection:bg-orange-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <LatestRelease />
        <WorkSection />
        <AboutSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}
