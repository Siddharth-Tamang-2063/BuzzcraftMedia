import React from 'react';
import { motion } from 'framer-motion';
import { FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi';
import nitesh from './nitesh.jpg';
import me2 from './me2.jpg';
import cofounder2 from './cofounder2.jpg';

const team = [
  {
    img: cofounder2,
    name: 'Himanshu Jha',
    role: 'Co-Founder',
    bio: 'Visionary strategist driving creative direction and client partnerships at BuzzCraftMedia.',
    delay: 0,
  },
  {
    img: nitesh,
    name: 'Nitesh Swarnakar',
    role: 'CEO & Founder',
    bio: 'The force behind BuzzCraftMedia. Leading the team with a passion for results and innovation.',
    delay: .1,
    featured: true,
  },
  {
    img: me2,
    name: 'Siddharth Tamang',
    role: 'Lead Developer',
    bio: 'Engineering the digital experiences that power our clients\' online presence.',
    delay: .2,
  },
];

const TeamCard = ({ m }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: .8, delay: m.delay, ease: [.16, 1, .3, 1] }}
    style={{
      background: m.featured ? 'rgba(74,222,128,0.04)' : 'var(--card)',
      border: `1px solid ${m.featured ? 'rgba(74,222,128,0.2)' : 'var(--border)'}`,
      borderRadius: 24,
      overflow: 'hidden',
      position: 'relative',
      transition: 'transform .4s cubic-bezier(.4,0,.2,1), box-shadow .4s',
    }}
    whileHover={{ y: -8, boxShadow: '0 30px 80px rgba(0,0,0,.6)' }}
  >
    {m.featured && (
      <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 2 }}>
        <span className="label" style={{ fontSize: 9, padding: '4px 10px' }}>Founder</span>
      </div>
    )}

    {/* Image */}
    <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/3.5' }}>
      <img
        src={m.img} alt={m.name}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', transition: 'transform .6s cubic-bezier(.4,0,.2,1)' }}
        onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
        onMouseLeave={e => e.target.style.transform = 'scale(1)'}
      />
      {/* Overlay gradient */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', background: 'linear-gradient(to top, rgba(8,8,9,.9), transparent)', pointerEvents: 'none' }} />
    </div>

    {/* Info */}
    <div style={{ padding: '24px 28px 28px' }}>
      <div style={{ marginBottom: 4 }}>
        <span style={{ fontFamily: 'DM Mono,monospace', fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--green)' }}>{m.role}</span>
      </div>
      <h3 className="syne" style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-.025em', color: 'var(--text)', marginBottom: 10 }}>{m.name}</h3>
      <p style={{ fontSize: 13.5, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 20 }}>{m.bio}</p>

      <div style={{ height: 1, background: 'var(--border)', marginBottom: 20 }} />

      <div style={{ display: 'flex', gap: 12 }}>
        {[FiLinkedin, FiTwitter, FiInstagram].map((Icon, i) => (
          <button key={i} style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text3)', cursor: 'pointer',
            transition: 'all .25s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(74,222,128,0.08)'; e.currentTarget.style.borderColor = 'rgba(74,222,128,0.3)'; e.currentTarget.style.color = '#4ade80'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text3)'; }}
          >
            <Icon size={14} />
          </button>
        ))}
      </div>
    </div>
  </motion.div>
);

const Animation = () => (
  <section id="member" style={{ background: 'var(--bg)', position: 'relative', overflow: 'hidden', padding: '120px 0' }}>
    <div className="orb" style={{ width: 500, height: 500, background: '#22d3ee', top: '10%', right: '-150px', opacity: .04 }} />

    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>

      <div style={{ textAlign: 'center', marginBottom: 72 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>
          <span className="label">The People</span>
        </motion.div>
        <div style={{ overflow: 'hidden' }}>
          <motion.h2
            initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: .9, ease: [.16, 1, .3, 1] }}
            className="syne"
            style={{ fontSize: 'clamp(32px,5vw,64px)', fontWeight: 800, letterSpacing: '-.04em', lineHeight: .95, color: 'var(--text)' }}
          >
            Meet the <span className="g-text">Team</span>
          </motion.h2>
        </div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: .3 }}
          style={{ fontSize: 15, color: 'var(--text2)', maxWidth: 400, margin: '20px auto 0', lineHeight: 1.8 }}
        >
          The minds and talent behind every campaign, strategy, and result.
        </motion.p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="team-grid">
        {team.map((m, i) => <TeamCard key={i} m={m} />)}
      </div>
    </div>

    <style>{`
      @media (max-width:900px) { .team-grid { grid-template-columns: repeat(2,1fr) !important; } }
      @media (max-width:560px) { .team-grid { grid-template-columns: 1fr !important; } }
    `}</style>
  </section>
);

export default Animation;