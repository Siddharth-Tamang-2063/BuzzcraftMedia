import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSquareInstagram, FaWhatsapp } from 'react-icons/fa6';
import { FaFacebook } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { FiSend, FiArrowUpRight } from 'react-icons/fi';

const socials = [
  { icon: <FaSquareInstagram size={18}/>, href:'https://www.instagram.com/buzzcraftmediaofficial?igsh=OWR0cXJwdmNzaDE1', label:'Instagram' },
  { icon: <FaFacebook size={18}/>, href:'https://www.facebook.com/profile.php?id=61565432281780', label:'Facebook' },
  { icon: <FaWhatsapp size={18}/>, href:'https://wa.me/qr/FVVYEQRBHSPLB1', label:'WhatsApp' },
  { icon: <SiGmail size={18}/>, href:'mailto:buzzcraftmedia.business@gmail.com', label:'Gmail' },
];

const Contact = () => {
  const [form, setForm] = useState({ name:'', email:'', budget:'', description:'' });
  const [sent, setSent] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    setSent(true);
    setForm({ name:'', email:'', budget:'', description:'' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" style={{ background:'var(--bg2)', position:'relative', overflow:'hidden', padding:'120px 0' }}>
      <div className="orb" style={{ width:600, height:600, background:'#4ade80', bottom:'-200px', right:'-200px', opacity:.05 }}/>

      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 40px' }}>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'start' }} className="contact-grid">

          {/* Left */}
          <div>
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:.6 }} style={{ marginBottom:28 }}>
              <span className="label">Contact Us</span>
            </motion.div>

            <div style={{ overflow:'hidden' }}>
              <motion.h2 initial={{ y:60,opacity:0 }} whileInView={{ y:0,opacity:1 }} viewport={{ once:true }} transition={{ duration:.9, ease:[.16,1,.3,1] }}
                className="syne" style={{ fontSize:'clamp(32px,4.5vw,60px)', fontWeight:800, letterSpacing:'-.04em', lineHeight:.95, color:'var(--text)', margin:0 }}>
                Let's Build
              </motion.h2>
            </div>
            <div style={{ overflow:'hidden' }}>
              <motion.h2 initial={{ y:60,opacity:0 }} whileInView={{ y:0,opacity:1 }} viewport={{ once:true }} transition={{ duration:.9, delay:.08, ease:[.16,1,.3,1] }}
                className="syne" style={{ fontSize:'clamp(32px,4.5vw,60px)', fontWeight:800, letterSpacing:'-.04em', lineHeight:.95, margin:'0 0 28px' }}>
                <span className="g-text">Something Great</span>
              </motion.h2>
            </div>

            <motion.p initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:.2 }}
              style={{ fontSize:15, color:'var(--text2)', lineHeight:1.9, maxWidth:400, marginBottom:40 }}>
              Fill in the form or reach us directly at{' '}
              <a href="mailto:buzzcraftmedia.business@gmail.com" style={{ color:'var(--green)', textDecoration:'none' }}>
                buzzcraftmedia.business@gmail.com
              </a>
            </motion.p>

            {/* Socials */}
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:.3 }}
              style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {socials.map((s,i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{ textDecoration:'none' }}>
                  <div style={{
                    display:'flex', alignItems:'center', gap:12,
                    padding:'14px 18px', borderRadius:14,
                    background:'var(--card)', border:'1px solid var(--border)',
                    color:'var(--text2)', fontSize:14, fontWeight:500,
                    transition:'all .25s', cursor:'pointer',
                  }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--border-green)'; e.currentTarget.style.color='var(--text)'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text2)'; }}
                  >
                    <span style={{ color:'var(--green)' }}>{s.icon}</span>
                    {s.label}
                    <FiArrowUpRight size={14} style={{ marginLeft:'auto' }}/>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:.8, ease:[.16,1,.3,1] }}
            style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:24, padding:'40px 36px' }}
          >
            {sent ? (
              <motion.div initial={{ scale:.9, opacity:0 }} animate={{ scale:1, opacity:1 }}
                style={{ textAlign:'center', padding:'60px 20px' }}>
                <div style={{ fontSize:48, marginBottom:16 }}>🎉</div>
                <h3 className="syne" style={{ fontSize:22, fontWeight:700, color:'var(--text)', marginBottom:8 }}>Message Sent!</h3>
                <p style={{ color:'var(--text2)', fontSize:14 }}>We'll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                  <div>
                    <label style={{ fontSize:11, fontFamily:'DM Mono,monospace', letterSpacing:'.1em', textTransform:'uppercase', color:'var(--text3)', display:'block', marginBottom:8 }}>Name</label>
                    <input required name="name" value={form.name} onChange={handle} placeholder="Your name" className="inp"/>
                  </div>
                  <div>
                    <label style={{ fontSize:11, fontFamily:'DM Mono,monospace', letterSpacing:'.1em', textTransform:'uppercase', color:'var(--text3)', display:'block', marginBottom:8 }}>Email</label>
                    <input required name="email" type="email" value={form.email} onChange={handle} placeholder="your@email.com" className="inp"/>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize:11, fontFamily:'DM Mono,monospace', letterSpacing:'.1em', textTransform:'uppercase', color:'var(--text3)', display:'block', marginBottom:8 }}>Budget</label>
                  <input required name="budget" type="number" value={form.budget} onChange={handle} placeholder="Estimated budget ($)" className="inp"/>
                </div>
                <div>
                  <label style={{ fontSize:11, fontFamily:'DM Mono,monospace', letterSpacing:'.1em', textTransform:'uppercase', color:'var(--text3)', display:'block', marginBottom:8 }}>Project Description</label>
                  <textarea required name="description" value={form.description} onChange={handle} placeholder="Tell us about your project..." className="inp" rows={5} style={{ resize:'vertical' }}/>
                </div>
                <motion.button
                  whileHover={{ scale:1.02, y:-2 }} whileTap={{ scale:.98 }}
                  type="submit" className="btn btn-green"
                  style={{ width:'100%', justifyContent:'center', marginTop:4, padding:'15px 24px' }}
                >
                  <span><FiSend/> Send Message</span>
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width:768px) { .contact-grid { grid-template-columns: 1fr !important; gap: 52px !important; } }
      `}</style>
    </section>
  );
};

export default Contact;