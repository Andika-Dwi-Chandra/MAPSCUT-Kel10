import React from 'react';

const SpesialiscutLogo = ({ width = "300px", height = "auto", className = "" }) => {
  return (
    <div className={`logo-container ${className}`} style={{ width, height, display: 'inline-block' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 500 400"
        width="100%"
        height="100%"
      >
        {/* ICON / SIMBOL RAMBUT */}
        <g fill="#000000">
          <path d="M210,160 C200,130 215,90 250,50 C220,90 210,120 220,150 C225,165 240,175 260,165 C290,150 310,110 295,30 C310,80 300,130 265,160 C250,172 220,175 210,160 Z" />
          <path d="M213,165 C205,145 210,120 230,95 C215,120 212,140 218,158 C222,170 235,175 245,170 C265,160 275,130 270,80 C280,115 272,150 250,168 C240,175 220,175 213,165 Z" opacity="0.8" />
        </g>

        {/* TEKS UTAMA: SPESIALISCUT */}
        <text
          x="250"
          y="235"
          fontFamily="Georgia, serif"
          fontSize="46"
          fontWeight="bold"
          letterSpacing="2"
          fill="#000000"
          textAnchor="middle"
        >
          SPESIALISCUT
        </text>

        {/* TEKS SEKUNDER: BARBER & SHOP */}
        <text
          x="250"
          y="285"
          fontFamily="'Montserrat', 'Arial', sans-serif"
          fontSize="24"
          fontWeight="700"
          letterSpacing="6"
          fill="#000000"
          textAnchor="middle"
        >
          BARBER & SHOP
        </text>

        {/* TEKS TAHUN: Est 2024 */}
        <text
          x="250"
          y="335"
          fontFamily="'Montserrat', 'Arial', sans-serif"
          fontSize="18"
          fontWeight="600"
          letterSpacing="1"
          fill="#000000"
          textAnchor="middle"
        >
          Est 2024
        </text>
      </svg>
    </div>
  );
};

export default SpesialiscutLogo;