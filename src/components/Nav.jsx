import React, { useState, useEffect } from 'react';
import { HiMiniBars4, HiXMark } from "react-icons/hi2";
import { motion, AnimatePresence } from "framer-motion";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    { label: 'Home',     href: '#home' },
    { label: 'About',    href: '#about' },
    { label: 'Services', href: '#service' },
    { label: 'Team',     href: '#member' },
    { label: 'Contact',  href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          transition: 'all .4s',
          background: scrolled ? 'rgba(8,8,9,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(74,222,128,0.07)' : '1px solid transparent',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <a href="#home" style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ position:'relative', width:34, height:34 }}>
              <div style={{ position:'absolute', inset:0, background:'#4ade80', borderRadius:10, opacity:.15, filter:'blur(6px)' }} />
              <div style={{
                position:'relative', width:34, height:34,
                background:'linear-gradient(135deg,#4ade80,#22c55e)',
                borderRadius:10,
                display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow:'0 0 20px rgba(74,222,128,0.25)',
              }}>
                <span style={{ fontFamily:'Syne,sans-serif', fontWeight:900, fontSize:16, color:'#080809' }}>B</span>
              </div>
            </div>
            <span style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:18, color:'#f0f0f2', letterSpacing:'-.02em' }}>
              Buzzcraft<span style={{ color:'#4ade80' }}>Media</span>
            </span>
          </a>

          {/* Desktop links */}
          <div style={{ display:'flex', alignItems:'center', gap:36 }} className="hide-mob">
            {links.map((l,i) => (
              <a key={i} href={l.href} className="nav-link" style={{ textDecoration:'none' }}>{l.label}</a>
            ))}
          </div>

          {/* CTA */}
          <div className="hide-mob">
            <a href="#contact" style={{ textDecoration:'none' }}>
              <motion.button
                whileHover={{ scale:1.04, y:-1 }}
                whileTap={{ scale:.97 }}
                className="btn btn-green"
                style={{ padding:'10px 22px', fontSize:13 }}
              >
                <span>Get Started</span>
              </motion.button>
            </a>
          </div>

          {/* Burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display:'none', background:'none', border:'none', color:'#f0f0f2', cursor:'pointer', padding:8, borderRadius:8 }}
            className="mob-burger"
          >
            <AnimatePresence mode="wait">
              {menuOpen
                ? <motion.div key="x" initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}} transition={{duration:.2}}><HiXMark size={22}/></motion.div>
                : <motion.div key="b" initial={{rotate:90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:.2}}><HiMiniBars4 size={22}/></motion.div>
              }
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity:0, y:-16 }}
            animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-16 }}
            transition={{ duration:.28, ease:[.22,1,.36,1] }}
            style={{
              position:'fixed', top:72, left:0, right:0, zIndex:49,
              background:'rgba(8,8,9,0.97)',
              backdropFilter:'blur(30px)',
              borderBottom:'1px solid rgba(74,222,128,0.1)',
              padding:'20px 24px 28px',
              display:'flex', flexDirection:'column', gap:4,
            }}
          >
            {links.map((l,i) => (
              <motion.a
                key={i} href={l.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity:0, x:-16 }}
                animate={{ opacity:1, x:0 }}
                transition={{ delay: i*.06 }}
                style={{
                  textDecoration:'none',
                  padding:'14px 16px', borderRadius:12,
                  color:'#d0d0d8', fontFamily:'DM Sans,sans-serif',
                  fontWeight:500, fontSize:16,
                  transition:'all .2s',
                }}
                onMouseEnter={e=>{ e.target.style.color='#4ade80'; e.target.style.background='rgba(74,222,128,0.05)'; }}
                onMouseLeave={e=>{ e.target.style.color='#d0d0d8'; e.target.style.background='transparent'; }}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.32}} style={{marginTop:12, paddingTop:16, borderTop:'1px solid rgba(255,255,255,0.06)'}}>
              <a href="#contact" onClick={()=>setMenuOpen(false)} style={{textDecoration:'none'}}>
                <button className="btn btn-green" style={{width:'100%',justifyContent:'center'}}>
                  <span>Get Started</span>
                </button>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hide-mob { display: none !important; }
          .mob-burger { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Nav;