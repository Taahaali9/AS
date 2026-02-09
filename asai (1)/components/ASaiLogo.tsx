
import React from 'react';
import { motion } from 'framer-motion';

interface ASaiLogoProps {
  size?: number; // Controls height
}

const ASaiLogo: React.FC<ASaiLogoProps> = ({ size = 32 }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1 }}
    aria-label="ASai Logo"
  >
    <svg 
      height={size}
      viewBox="0 0 220 120" // Wider aspect ratio for text
      xmlns="http://www.w3.org/2000/svg" 
    >
      <g>
        {/* Pawn Icon - now purple */}
        <g fill="#A855F7">
          <path d="M 25,20 L 35,5 L 40,15 L 45,5 L 55,20 Z" />
          <circle cx="40" cy="38" r="16" />
          <path d="M 20,55 H 60 L 55,75 H 25 Z" />
          <path d="M 10,105 H 70 L 65,115 H 15 Z" />
        </g>
        <path d="M 25,75 C 10,85 10,95 10,105" fill="none" stroke="#A855F7" strokeWidth="5" />
        <path d="M 55,75 C 70,85 70,95 70,105" fill="none" stroke="#A855F7" strokeWidth="5" />
        
        {/* 'AS' Text inside the pawn */}
        <text
          x="40"
          y="65"
          fontFamily="Space Mono, monospace"
          fontSize="22"
          fontWeight="bold"
          fill="#FEFFFE"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          AS
        </text>

        {/* 'ASai' Text */}
        <text
          x="150"
          y="75"
          fontFamily="'Space Grotesk', sans-serif"
          fontSize="50"
          fontWeight="700"
          fill="#FEFFFE"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          ASai
        </text>
      </g>
    </svg>
  </motion.div>
);

export default ASaiLogo;