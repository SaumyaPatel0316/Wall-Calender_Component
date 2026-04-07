import React from 'react';
import './SpiralBinding.css';

const SpiralBinding = () => {
  // Generate a bunch of loops for the visual spiral binding
  const loops = Array.from({ length: 32 }); 

  return (
    <div className="spiral-wrapper">
      <div className="hanging-hook"></div>
      <div className="spiral-container">
         {loops.map((_, i) => (
           <div key={i} className="spiral-loop">
              <div className="spiral-cutout top-cutout"></div>
              <div className="spiral-wire"></div>
              <div className="spiral-cutout bottom-cutout"></div>
           </div>
         ))}
      </div>
    </div>
  );
};

export default SpiralBinding;
