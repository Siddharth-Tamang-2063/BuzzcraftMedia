import React from 'react';
import { motion } from 'framer-motion';
import { AiOutlineStock, AiFillLike } from 'react-icons/ai';
import { FaSearch, FaAd, FaGoogle } from 'react-icons/fa';
import { CgWebsite } from 'react-icons/cg';
import { FaMeta } from 'react-icons/fa6';
import { SiAdobe } from 'react-icons/si';
import { FiArrowUpRight } from 'react-icons/fi';

const services = [
  { icon: <AiOutlineStock size={22}/>, n:'01', title:'Sales Strategy', desc:'Converting potential leads into long-term loyal customers with proven, data-driven sales funnels.', tags:['Lead Gen','CRM','Conversion'], color:'rgba(74,222,128,0.08)', border:'rgba(74,222,128,0.15)' },
  { icon: <FaSearch size={20}/>, n:'02', title:'SEO / SEM', desc:'Maximize visibility, drive organic traffic, and optimize ad campaigns for measurable, lasting growth.', tags:['On-Page','Technical','PPC'], color:'rgba(34,211,238,0.07)', border:'rgba(34,211,238,0.15)' },
  { icon: <CgWebsite size={22}/>, n:'03', title:'Website Design', desc:'Crafting stunning, user-friendly websites that captivate audiences and drive seamless digital experiences.', tags:['UI/UX','Responsive','CMS'], color:'rgba(129,140,248,0.07)', border:'rgba(129,140,248,0.15)' },
  { icon: <FaAd size={20}/>, n:'04', title:'Advertising', desc:"Targeted advertising campaigns that boost your brand's visibility and deliver measurable results across all platforms.", tags:['Display','Retargeting','RTB'], color:'rgba(251,191,36,0.06)', border:'rgba(251,191,36,0.15)' },
  { icon: <FaMeta size={22}/>, n:'05', title:'Meta Ads', desc:'Reach your audience across Facebook, Instagram & Messenger with campaigns that drive real conversions.', tags:['Facebook','Instagram','Reels'], color:'rgba(74,222,128,0.08)', border:'rgba(74,222,128,0.15)' },
  { icon: <FaGoogle size={20}/>, n:'06', title:'Google Ads', desc:'Maximize visibility through targeted search, display, and YouTube ads with measurable ROI.', tags:['Search','Display','YouTube'], color:'rgba(34,211,238,0.07)', border:'rgba(34,211,238,0.15)' },
  { icon: <AiFillLike size={22}/>, n:'07', title:'Social Media', desc:'Grow your audience and boost brand awareness with expert content strategy across every major platform.', tags:['Strategy','Growth','Engagement'], color:'rgba(129,140,248,0.07)', border:'rgba(129,140,248,0.15)' },
  { icon: <SiAdobe size={20}/>, n:'08', title:'Graphic Design', desc:'Visually compelling designs that capture attention, enhance brand identity, and communicate your message.', tags:['Branding','Motion','Print'], color:'rgba(251,191,36,0.06)', border:'rgba(251,191,36,0.15)' },
];

const ServiceCard = ({ s, i }) => (
  <motion.div
    initial={{ opacity:0, y:40 }}
    whileInView={{ opacity:1, y:0 }}
    viewport={{ once:true, margin:'-40px' }}
    transition={{ duration:.7, delay:(i%4)*.08, ease:[.16,1,.3,1] }}
    whileHover={{ y:-6 }}
    className="svc-card"
    style={{
      background:'var(--card)',
      border:'1px solid var(--border)',
      borderRadius:20, padding:'36px 32px',
      position:'relative', overflow:'hidden',
      cursor:'default', transition:'border-color .3s, box-shadow .3s',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor=s.border; e.currentTarget.style.boxShadow='0 20px 60px rgba(0,0,0,.5)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.boxShadow='none'; }}
  >
    <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${s.border},transparent)` }}/>

    <div className="syne" style={{ position:'absolute', bottom:-16, right:4, fontSize:96, fontWeight:800, color:'rgba(255,255,255,0.025)', lineHeight:1, userSelect:'none', pointerEvents:'none' }}>{s.n}</div>

    <div className="svc-icon" style={{ width:48, height:48, borderRadius:14, background:s.color, border:`1px solid ${s.border}`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:24, color:'var(--text)' }}>
      {s.icon}
    </div>

    <div style={{ position:'absolute', top:28, right:28, color:'var(--text3)' }}><FiArrowUpRight size={18}/></div>

    <h3 className="syne svc-title" style={{ fontSize:18, fontWeight:700, letterSpacing:'-.02em', color:'var(--text)', marginBottom:10 }}>{s.title}</h3>
    <p className="svc-desc" style={{ fontSize:13.5, color:'var(--text2)', lineHeight:1.8, marginBottom:24 }}>{s.desc}</p>

    <div className="svc-tags" style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
      {s.tags.map((t,j) => (
        <span key={j} style={{ fontFamily:'DM Mono,monospace', fontSize:9.5, letterSpacing:'.1em', textTransform:'uppercase', padding:'4px 10px', borderRadius:100, background:'rgba(255,255,255,0.04)', color:'var(--text3)', border:'1px solid rgba(255,255,255,0.06)' }}>{t}</span>
      ))}
    </div>
  </motion.div>
);

const Service = () => (
  <section id="service" style={{ background:'var(--bg2)', position:'relative', overflow:'hidden', padding:'120px 0' }}>
    <div className="orb" style={{ width:600, height:600, background:'#4ade80', top:'-200px', left:'-200px', opacity:.04 }}/>

    <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 40px' }}>
      <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:24, marginBottom:72 }}>
        <div>
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:.6 }} style={{ marginBottom:20 }}>
            <span className="label">What We Offer</span>
          </motion.div>
          <div style={{ overflow:'hidden' }}>
            <motion.h2 initial={{ y:60, opacity:0 }} whileInView={{ y:0, opacity:1 }} viewport={{ once:true }} transition={{ duration:.9, ease:[.16,1,.3,1] }} className="syne" style={{ fontSize:'clamp(32px,4.5vw,60px)', fontWeight:800, letterSpacing:'-.04em', lineHeight:.95, color:'var(--text)', margin:0 }}>
              Services Built to
            </motion.h2>
          </div>
          <div style={{ overflow:'hidden' }}>
            <motion.h2 initial={{ y:60, opacity:0 }} whileInView={{ y:0, opacity:1 }} viewport={{ once:true }} transition={{ duration:.9, delay:.08, ease:[.16,1,.3,1] }} className="syne" style={{ fontSize:'clamp(32px,4.5vw,60px)', fontWeight:800, letterSpacing:'-.04em', lineHeight:.95, margin:0 }}>
              <span className="g-text">Dominate</span> & Scale
            </motion.h2>
          </div>
        </div>
        <motion.p initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:.3 }} style={{ fontSize:15, color:'var(--text2)', maxWidth:320, lineHeight:1.8 }}>
          From SEO to social media, we deliver measurable results and drive meaningful growth for your business.
        </motion.p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }} className="service-grid">
        {services.map((s,i) => <ServiceCard key={i} s={s} i={i}/>)}
      </div>
    </div>

    <style>{`
      @media (max-width: 1100px) {
        .service-grid { grid-template-columns: repeat(2,1fr) !important; }
      }
      @media (max-width: 560px) {
        .service-grid { grid-template-columns: repeat(2,1fr) !important; gap: 10px !important; }
        .svc-card { padding: 18px 14px !important; border-radius: 14px !important; }
        .svc-icon { width: 36px !important; height: 36px !important; border-radius: 10px !important; margin-bottom: 14px !important; }
        .svc-title { font-size: 13px !important; margin-bottom: 8px !important; }
        .svc-desc { font-size: 11px !important; line-height: 1.65 !important; margin-bottom: 12px !important;
          display: -webkit-box !important; -webkit-line-clamp: 3 !important;
          -webkit-box-orient: vertical !important; overflow: hidden !important; }
        .svc-tags { gap: 4px !important; }
        .svc-tags span { font-size: 8px !important; padding: 3px 7px !important; }
      }
    `}</style>
  </section>
);

export default Service;