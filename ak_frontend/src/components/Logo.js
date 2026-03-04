import React from 'react'


const Logo = ({width,height}) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 120" width="155.0850186526587" height="370.166795287781673">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ff7a18" />
      <stop offset="100%" stop-color="#ffb347" />
    </linearGradient>
  </defs>

  
  <g transform="translate(10,20)">
    <rect x="0" y="20" rx="10" ry="10" width="70" height="45" fill="url(#grad)" />
    <circle cx="20" cy="75" r="6" fill="#333" />
    <circle cx="50" cy="75" r="6" fill="#333" />
    <path d="M10 20 L25 5 H65" stroke="#333" stroke-width="5" fill="none" stroke-linecap="round" />
  </g>

  
  <text x="100" y="70" font-family="Poppins, Arial, sans-serif" font-size="48" font-weight="700" fill="#222">
    Apna<tspan fill="url(#grad)">Cart</tspan>
  </text>
</svg>

  )
}

export default Logo