import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * ImageReveal component for a sophisticated image loading/reveal effect.
 * Uses GSAP to animate a mask over the image as it enters the viewport.
 */
const ImageReveal = ({ src, alt, className = '' }) => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const coverRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const cover = coverRef.current;
    const image = imageRef.current;

    // Initial state: cover is fully visible, image is slightly scaled
    gsap.set(image, { scale: 1.1 });

    // Create a timeline for the reveal animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top bottom', // Start when the top of the container hits the bottom of the viewport
        end: 'bottom top',
        toggleActions: 'play none none none',
      },
    });

    tl.to(cover, {
      scaleX: 0, // Wipe the cover from left to right
      transformOrigin: 'right',
      duration: 1.2,
      ease: 'power3.inOut',
    })
    .to(image, {
      scale: 1, // Scale the image down to 1 (subtle zoom out)
      duration: 1.2,
      ease: 'power3.inOut',
    }, '<') // Start simultaneously with the cover wipe

  }, [src]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* The image itself, slightly scaled up initially */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
      />
      {/* The cover element that animates away */}
      <div
        ref={coverRef}
        className="absolute inset-0 bg-fable-primary"
      />
    </div>
  );
};

export default ImageReveal;
