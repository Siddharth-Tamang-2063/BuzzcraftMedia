import React from 'react';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';
import buzz2 from './buzz2.jpg';

const stats = [
  { end:169, suffix:'+', label:'Satisfied Clients', desc:'Brands that trusted us' },
  { end:13,  suffix:'+', label:'Brand Collaborations', desc:'Strategic partnerships' },
  { end:20,  suffix:'+', label:'Awards Won', desc:'Industry recognition' },
];

const About = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="about" style={{ background:'var(--bg)', position:'relative', overflow:'hidden', padding:'120px 0' }}>

      {/* Subtle bg accent */}
      <div className="orb" style={{ width:500, height:500, background:'#4ade80', bottom:'-100px', right:'-100px', opacity:.04 }}/>

      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 40px' }}>

        {/* Top label */}
        <motion.div
          initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:.6 }}
          style={{ marginBottom:64 }}
        >
          <span className="label">Who We Are</span>
        </motion.div>

        {/* Main grid */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }} className="about-grid">

          {/* Left */}
          <div>
            <div style={{ overflow:'hidden' }}>
              <motion.h2
                initial={{ y:80, opacity:0 }} whileInView={{ y:0, opacity:1 }}
                viewport={{ once:true }} transition={{ duration:1, ease:[.16,1,.3,1] }}
                className="syne"
                style={{ fontSize:'clamp(36px,5vw,68px)', fontWeight:800, letterSpacing:'-.04em', lineHeight:.92, color:'var(--text)', marginBottom:0 }}
              >
                We Dominate
              </motion.h2>
            </div>
            <div style={{ overflow:'hidden' }}>
              <motion.h2
                initial={{ y:80, opacity:0 }} whileInView={{ y:0, opacity:1 }}
                viewport={{ once:true }} transition={{ duration:1, delay:.08, ease:[.16,1,.3,1] }}
                className="syne"
                style={{ fontSize:'clamp(36px,5vw,68px)', fontWeight:800, letterSpacing:'-.04em', lineHeight:.92, fontStyle:'italic' }}
              >
                <span className="g-text">Digital Marketing.</span>
              </motion.h2>
            </div>

            <div style={{ height:1, background:'linear-gradient(90deg,rgba(74,222,128,.3),transparent)', margin:'32px 0', width:200 }}/>

            <motion.p
              initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ duration:.8, delay:.2 }}
              style={{ fontSize:'clamp(14px,1.2vw,16px)', color:'var(--text2)', lineHeight:1.9, maxWidth:460 }}
            >
              We are <strong style={{ color:'var(--text)', fontWeight:600 }}>Buzzcraftmedia</strong> — a full-service digital marketing
              agency with unmatched expertise in SEO, paid advertising, and social media strategies.
              Our data-driven, innovative approach ensures your brand stays ahead of the competition,
              driving traffic, conversions, and ROI like no other.
            </motion.p>

            <motion.div
              initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ duration:.6, delay:.35 }}
              style={{ marginTop:36, display:'flex', gap:12, flexWrap:'wrap' }}
            >
              <a href="#service" style={{ textDecoration:'none' }}>
                <motion.button whileHover={{ scale:1.04, y:-2 }} whileTap={{ scale:.97 }} className="btn btn-green">
                  <span>Our Services</span>
                </motion.button>
              </a>
              <a href="#contact" style={{ textDecoration:'none' }}>
                <motion.button whileHover={{ scale:1.04, y:-2 }} whileTap={{ scale:.97 }} className="btn btn-ghost">
                  <span>Get in Touch</span>
                </motion.button>
              </a>
            </motion.div>
          </div>

          {/* Right — image */}
          <motion.div
            initial={{ opacity:0, scale:.9 }} whileInView={{ opacity:1, scale:1 }}
            viewport={{ once:true }} transition={{ duration:1, ease:[.16,1,.3,1] }}
            style={{ position:'relative' }}
          >
            <div style={{
              position:'absolute', inset:'-2px',
              borderRadius:28,
              background:'linear-gradient(135deg,rgba(74,222,128,.2),transparent,rgba(34,211,238,.15))',
              zIndex:0,
            }}/>
            <img
              src={buzz2} alt="Buzzcraftmedia"
              style={{
                width:'100%', borderRadius:24,
                objectFit:'cover', aspectRatio:'4/3',
                position:'relative', zIndex:1,
                boxShadow:'0 40px 100px rgba(0,0,0,.6)',
              }}
            />
            {/* Floating badge */}
            <motion.div
              initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay:.5 }}
              style={{
                position:'absolute', bottom:-20, left:-20, zIndex:2,
                background:'var(--card)',
                border:'1px solid var(--border-green)',
                borderRadius:16, padding:'16px 20px',
                boxShadow:'0 20px 60px rgba(0,0,0,.5)',
              }}
            >
              <div className="syne g-text" style={{ fontSize:28, fontWeight:800, lineHeight:1 }}>169+</div>
              <div style={{ fontSize:11, color:'var(--text3)', marginTop:4, fontFamily:'DM Mono,monospace', letterSpacing:'.1em', textTransform:'uppercase' }}>Happy Clients</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats row */}
        <div
          ref={ref}
          style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:1, marginTop:80, background:'var(--border)', borderRadius:20, overflow:'hidden' }}
          className="about-stats"
        >
          {stats.map((s,i) => (
            <motion.div
              key={i}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay: i*.1, duration:.7 }}
              style={{ background:'var(--bg2)', padding:'40px 36px' }}
            >
              <div className="syne g-text" style={{ fontSize:'clamp(36px,4vw,56px)', fontWeight:800, letterSpacing:'-.04em', lineHeight:1 }}>
                {isInView && <CountUp start={0} end={s.end} duration={2.5} suffix={s.suffix}/>}
              </div>
              <div style={{ color:'var(--text)', fontWeight:600, fontSize:16, marginTop:8 }}>{s.label}</div>
              <div style={{ color:'var(--text3)', fontSize:13, marginTop:4 }}>{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .about-grid { @media (max-width:768px) { grid-template-columns:1fr !important; gap:48px !important; } }
        .about-stats { @media (max-width:640px) { grid-template-columns:1fr !important; } }
        @media (max-width:768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width:640px) {
          .about-stats { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default About;