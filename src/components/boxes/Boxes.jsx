import React from 'react';

const Boxes = ({ items }) => {
  return (
    <div className="card-hover glass border border-white/[0.06] rounded-2xl p-6 m-3 flex-1 min-w-[250px] group cursor-default">
      {/* Header row */}
      <div className="flex items-start justify-between mb-4">
        <div className="icon-bg text-[#4ade80]">
          {items.src}
        </div>
        <span className="text-5xl font-black text-white/[0.04] group-hover:text-white/[0.07] transition-all duration-300 font-title leading-none select-none">
          {items.number}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-white font-bold text-lg mb-3 font group-hover:text-[#4ade80] transition-colors duration-300">
        {items.text1}
      </h3>

      {/* Description */}
      <p className="text-[#71717a] text-sm leading-relaxed font group-hover:text-[#a1a1aa] transition-colors duration-300">
        {items.text2}
      </p>

      {/* Bottom accent line */}
      <div className="mt-4 h-[1px] bg-gradient-to-r from-[#4ade80]/0 via-[#4ade80]/30 to-[#4ade80]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};

export default Boxes;