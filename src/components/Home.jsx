import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Svg  from './asset.svg';
import Svg2 from './asset2.svg';

const stats = [
  { n: '169+', l: 'Clients Served' },
  { n: '13+',  l: 'Brand Partners' },
  { n: '20+',  l: 'Awards Won' },
];

const Home = () => (
  <div
    id="home"
    className="font-title bg-[#09090b] text-[#f4f4f5] w-full min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-20 relative overflow-hidden"
  >
    {/* Ambient glow */}
    <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[#4ade80] opacity-[0.06] blur-[120px] pointer-events-none" />

    {/* Status badge */}
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(74,222,128,0.2)] bg-[rgba(74,222,128,0.04)] mb-10"
    >
      <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
      <span className="text-[#4ade80] text-xs font-mono tracking-[.18em] uppercase">
        Digital Marketing Agency — Est. 2024
      </span>
    </motion.div>

    {/* Main heading */}
    <div className="text-center max-w-5xl mb-8 overflow-hidden">
      <motion.h1
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="font-extrabold leading-[0.92] tracking-[-0.04em]"
        style={{ fontSize: 'clamp(42px, 8vw, 104px)' }}
      >
        Transform Your
      </motion.h1>
      <motion.h1
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="font-extrabold leading-[0.92] tracking-[-0.04em]"
        style={{ fontSize: 'clamp(42px, 8vw, 104px)' }}
      >
        Brand with{' '}
        <span
          style={{
            background: 'linear-gradient(135deg, #4ade80, #22d3ee)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Expert Marketing
        </span>
      </motion.h1>
    </div>

    {/* Divider line */}
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="w-24 h-px bg-gradient-to-r from-transparent via-[#4ade80] to-transparent mb-8"
      style={{ transformOrigin: 'center' }}
    />

    {/* Subheading */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="text-center text-[#a1a1aa] max-w-xl leading-[1.8] mb-12"
      style={{ fontSize: 'clamp(15px, 1.4vw, 18px)' }}
    >
      We partner with ambitious brands to dominate their digital landscape —
      driving measurable growth through precision marketing.
    </motion.p>

    {/* Buttons */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.42 }}
      className="flex flex-col sm:flex-row gap-3 items-center mb-20"
    >
      <Link to="/appointment" style={{ textDecoration: 'none' }}>
        <motion.button
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4ade80] font-bold text-[#09090b] text-sm tracking-wide transition-all duration-300"
          style={{ boxShadow: '0 0 0 0 rgba(74,222,128,0)' }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 28px rgba(74,222,128,0.35)'}
          onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 0 0 rgba(74,222,128,0)'}
        >
          Book Appointment <FiArrowRight />
        </motion.button>
      </Link>

      <a href="#service" style={{ textDecoration: 'none' }}>
        <motion.button
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[#f4f4f5] text-sm tracking-wide border border-white/10 bg-transparent transition-all duration-300 hover:border-[#4ade80]/30 hover:text-[#4ade80]"
        >
          Explore Services <FiArrowRight />
        </motion.button>
      </a>
    </motion.div>

    {/* Stats */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.55 }}
      className="w-full max-w-2xl grid grid-cols-3 rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.02]"
    >
      {stats.map((s, i) => (
        <div
          key={i}
          className="py-7 text-center"
          style={{ borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}
        >
          <div
            className="font-extrabold tracking-tight leading-none mb-1"
            style={{
              fontSize: 'clamp(24px, 3.5vw, 40px)',
              background: 'linear-gradient(135deg, #4ade80, #86efac)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Syne, sans-serif',
            }}
          >
            {s.n}
          </div>
          <div className="text-[10px] text-[#606068] font-mono tracking-[.14em] uppercase">{s.l}</div>
        </div>
      ))}
    </motion.div>

    {/* SVG graphics — subtle, not center stage */}
    <div className="absolute bottom-10 left-0 right-0 flex justify-between px-8 pointer-events-none opacity-20 hidden lg:flex">
      <motion.img
        src={Svg} alt=""
        initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="w-32"
      />
      <motion.img
        src={Svg2} alt=""
        initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="w-32"
      />
    </div>
  </div>
);

export default Home;