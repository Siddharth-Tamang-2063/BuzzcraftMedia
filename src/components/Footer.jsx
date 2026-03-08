import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

const Footer = () => {
  const links = {
    Company: [
      { l:'Home', h:'#home' },
      { l:'About', h:'#about' },
      { l:'Services', h:'#service' },
      { l:'Team', h:'#member' },
    ],
    Services: [
      { l:'SEO / SEM', h:'#service' },
      { l:'Meta Ads', h:'#service' },
      { l:'Google Ads', h:'#service' },
      { l:'Website Design', h:'#service' },
    ],
    Contact: [
      { l:'Get in Touch', h:'#contact' },
      { l:'Book Appointment', h:'/appointment' },
      { l:'buzzcraftmedia.business@gmail.com', h:'mailto:buzzcraftmedia.business@gmail.com' },
    ],
  };

  const socials = [
    { Icon:FaInstagram, href:'https://www.instagram.com/buzzcraftmediaofficial?igsh=OWR0cXJwdmNzaDE1' },
    { Icon:FaFacebook,  href:'https://www.facebook.com/profile.php?id=61565432281780' },
    { Icon:FaWhatsapp,  href:'https://wa.me/qr/FVVYEQRBHSPLB1' },
  ];

  return (
    <footer style={{ background:'var(--bg)', borderTop:'1px solid var(--border)', position:'relative', overflow:'hidden' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'80px 40px 0' }}>

        {/* Top: brand + links */}
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:40, paddingBottom:64, borderBottom:'1px solid var(--border)' }} className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:20 }}>
              <div style={{
                width:34, height:34,
                background:'linear-gradient(135deg,#4ade80,#22c55e)',
                borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow:'0 0 20px rgba(74,222,128,0.2)',
              }}>
                <span style={{ fontFamily:'Syne,sans-serif', fontWeight:900, fontSize:16, color:'#080809' }}>B</span>
              </div>
              <span style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:18, color:'#f0f0f2' }}>
                Buzzcraft<span style={{ color:'#4ade80' }}>Media</span>
              </span>
            </div>
            <p style={{ fontSize:13.5, color:'var(--text3)', lineHeight:1.8, maxWidth:260, marginBottom:28 }}>
              Your reliable creative partner for digital marketing excellence. We make your success our priority.
            </p>
            <div style={{ display:'flex', gap:10 }}>
              {socials.map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer" style={{ textDecoration:'none' }}>
                  <div style={{
                    width:36, height:36, borderRadius:10,
                    background:'rgba(255,255,255,0.04)',
                    border:'1px solid var(--border)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    color:'var(--text3)', transition:'all .25s',
                  }}
                  onMouseEnter={e=>{ e.currentTarget.style.background='rgba(74,222,128,0.08)'; e.currentTarget.style.borderColor='rgba(74,222,128,0.3)'; e.currentTarget.style.color='#4ade80'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text3)'; }}
                  >
                    <Icon size={15}/>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <div style={{ fontFamily:'DM Mono,monospace', fontSize:10, letterSpacing:'.2em', textTransform:'uppercase', color:'var(--text3)', marginBottom:20 }}>{group}</div>
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10 }}>
                {items.map((item,i) => (
                  <li key={i}>
                    <a href={item.h} style={{
                      textDecoration:'none', fontSize:13.5,
                      color:'var(--text2)', transition:'color .2s',
                      wordBreak:'break-all',
                    }}
                    onMouseEnter={e=>e.target.style.color='var(--text)'}
                    onMouseLeave={e=>e.target.style.color='var(--text2)'}
                    >
                      {item.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'24px 0', flexWrap:'wrap', gap:12 }}>
          <p style={{ fontSize:12.5, color:'var(--text3)', fontFamily:'DM Mono,monospace', letterSpacing:'.04em' }}>
            © 2024 BuzzCraftMedia. All rights reserved.
          </p>
          <p style={{ fontSize:12.5, color:'var(--text3)', fontFamily:'DM Mono,monospace' }}>
            Your Reliable Creative Partner
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width:900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width:560px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
};

export default Footer;