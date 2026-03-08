import React from 'react'
import Box from './boxes/Boxes';
import { AiOutlineStock } from 'react-icons/ai';
import { FaMeta } from "react-icons/fa6";
import { FaGoogle } from "react-icons/fa";
import { AiFillLike } from "react-icons/ai";
import { SiAdobe } from "react-icons/si";
import { GrCopy } from "react-icons/gr";
import { BiBookContent } from "react-icons/bi";
import { FaVideo } from "react-icons/fa";
import { BsFillCameraReelsFill } from "react-icons/bs";
import { motion } from "framer-motion";
import Nav from './Nav';

const allServices = [
  { src: <FaMeta size={28} />, number: '01', text1: "Meta Ads", text2: "Leverage Meta Ads to reach your audience across Facebook, Instagram, and Messenger. We craft targeted campaigns that drive engagement, conversions, and measurable business growth." },
  { src: <FaGoogle size={28} />, number: '02', text1: "Google Ads", text2: "Utilize Google Ads to reach potential customers through targeted search, display, and video ads. Maximize visibility, increase traffic, and drive conversions for business growth." },
  { src: <AiFillLike size={28} />, number: '03', text1: "Social Media Management", text2: "Enhance your brand's online presence with expert social media management. We create engaging content, grow your audience, and boost brand awareness across multiple platforms." },
  { src: <SiAdobe size={28} />, number: '04', text1: "Graphic Designing", text2: "Transform your brand with creative graphic designing. We craft visually appealing designs that capture attention, enhance brand identity, and communicate your message effectively." },
  { src: <GrCopy size={28} />, number: '05', text1: "Copywriting", text2: "Craft compelling content with expert copywriting. We create persuasive, engaging copy that resonates with your audience and drives action, boosting brand visibility and conversions." },
  { src: <BiBookContent size={28} />, number: '06', text1: "Content Creation", text2: "Create engaging and high-quality content that connects with your audience. We specialize in crafting captivating articles, videos, and visuals to boost brand awareness and engagement." },
  { src: <FaVideo size={28} />, number: '07', text1: "Video Editing", text2: "Enhance your content with professional video editing. We create polished, captivating videos that tell your story, engage your audience, and elevate your brand's presence." },
  { src: <BsFillCameraReelsFill size={28} />, number: '08', text1: "Reels", text2: "Create captivating Reels that engage and entertain. We craft short, impactful videos designed to boost your brand's reach and connect with your audience on social media." },
  { src: <AiOutlineStock size={28} />, number: '09', text1: "Sales Strategy", text2: "Experts in sales strategy, we deliver unmatched results by converting potential leads into long-term loyal customers through proven methodologies." },
];

const Servicesfull = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <Nav />
      <div className="pt-28 pb-20 relative overflow-hidden">
        {/* Orbs */}
        <div className="orb w-[500px] h-[500px] bg-[#4ade80] top-[-100px] left-[50%] translate-x-[-50%]" style={{opacity:0.05}}></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="section-label mb-4 font"
            >
              — Everything We Offer
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight font-title"
            >
              All <span className="gradient-text">Services</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-[#71717a] max-w-lg mx-auto text-base font"
            >
              A comprehensive suite of digital marketing solutions crafted to elevate your brand across every channel.
            </motion.p>
          </div>

          <div className="divider mb-16"></div>

          {/* Services grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {allServices.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <Box items={item} icon={item.src} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Servicesfull