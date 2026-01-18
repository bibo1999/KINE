import React from 'react';
import FastMarquee from 'react-fast-marquee';

/**
 * Simple Marquee component for continuous horizontal scrolling text.
 */
const Marquee = ({ children, speed = 60, className = '' }) => {
  return (
    <div className={`py-4 overflow-hidden border-y border-fable-primary ${className}`}>
      <FastMarquee speed={speed} gradient={false}>
        <div className="flex space-x-12 text-h2 font-serif uppercase whitespace-nowrap">
          {children}
        </div>
      </FastMarquee>
    </div>
  );
};

export default Marquee;
