// Save this as: src/components/BloomSection.jsx

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useInView } from 'framer-motion';
import Dinnerware from '../../assets/Images/Dinnerwear.png';
import Glassware from '../../assets/Images/Glassware.png';
import Banner from '../../assets/Images/Banner.jpg';

gsap.registerPlugin(ScrollTrigger);

const BloomSection = () => {
  const sectionRef = useRef(null);
  const leftImageRef = useRef(null);
  const rightImageRef = useRef(null);
  const centerImageRef = useRef(null);
  const titleRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Mobile fade-in refs
  const mobileLeftRef = useRef(null);
  const mobileCenterRef = useRef(null);
  const mobileRightRef = useRef(null);
  
  const isLeftInView = useInView(mobileLeftRef, { once: true, margin: "-100px" });
  const isCenterInView = useInView(mobileCenterRef, { once: true, margin: "-100px" });
  const isRightInView = useInView(mobileRightRef, { once: true, margin: "-100px" });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Only apply complex GSAP animations on desktop
    if (!isMobile && sectionRef.current) {
      const ctx = gsap.context(() => {
        const section = sectionRef.current;
        
        // Create a timeline for coordinated animations
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          }
        });

        // Title animation
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 100 },
          { opacity: 1, y: 0, duration: 0.3 },
          0
        );

        // Left image animation
        tl.fromTo(
          leftImageRef.current,
          { x: -300, opacity: 0, rotation: -15, scale: 0.8 },
          { x: 0, opacity: 1, rotation: 0, scale: 1, duration: 0.4 },
          0.1
        )
        .to(
          leftImageRef.current,
          { rotation: -8, x: -20, y: 30, scale: 0.95, duration: 0.3 },
          0.5
        );

        // Center image animation
        tl.fromTo(
          centerImageRef.current,
          { scale: 0.5, opacity: 0, y: 100 },
          { scale: 1, opacity: 1, y: 0, duration: 0.4 },
          0.2
        )
        .to(
          centerImageRef.current,
          { y: -50, duration: 0.3 },
          0.5
        );

        // Right image animation
        tl.fromTo(
          rightImageRef.current,
          { x: 300, opacity: 0, rotation: 15, scale: 0.8 },
          { x: 0, opacity: 1, rotation: 0, scale: 1, duration: 0.4 },
          0.3
        )
        .to(
          rightImageRef.current,
          { rotation: 8, x: 20, y: 40, scale: 0.95, duration: 0.3 },
          0.5
        );

      }, sectionRef);

      return () => ctx.revert();
    }
  }, [isMobile]);

  // Mobile version - simple stack layout
  if (isMobile) {
    return (
      <section className="relative bg-gradient-to-b from-neutral-50 to-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-serif mb-4">
              Bloom in Colors
            </h2>
            <p className="text-base text-gray-600 max-w-xl mx-auto">
              Each piece tells a story of craftsmanship, bringing warmth and elegance to your everyday moments.
            </p>
          </motion.div>

          {/* Images Stack */}
          <div className="space-y-8">
            {/* Left Image */}
            <motion.div
              ref={mobileLeftRef}
              initial={{ opacity: 0, y: 60 }}
              animate={isLeftInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={Dinnerware}
                  alt="Elegant dinnerware"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-serif">Timeless Elegance</h3>
                <p className="text-sm text-gray-500">Dinnerware Collection</p>
              </div>
            </motion.div>

            {/* Center Image */}
            <motion.div
              ref={mobileCenterRef}
              initial={{ opacity: 0, y: 60 }}
              animate={isCenterInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="w-full"
            >
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={Banner}
                  alt="Featured collection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-6 left-0 right-0 text-center text-white">
                  <h3 className="text-2xl font-serif mb-2">Featured Collection</h3>
                  <p className="text-sm">Where beauty meets function</p>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              ref={mobileRightRef}
              initial={{ opacity: 0, y: 60 }}
              animate={isRightInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full"
            >
              <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={Glassware}
                  alt="Crystal glassware"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-serif">Crystal Clear</h3>
                <p className="text-sm text-gray-500">Glassware Collection</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Desktop version - complex scroll animations
  return (
    <section 
      ref={sectionRef}
      className="relative min-h-[200vh] bg-gradient-to-b from-neutral-50 to-white py-32 overflow-hidden"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 w-full">
          {/* Title */}
          <div ref={titleRef} className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-serif mb-6">
              Bloom in Colors
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Each piece tells a story of craftsmanship, bringing warmth and elegance to your everyday moments.
            </p>
          </div>

          {/* Images Container */}
          <div className="relative w-full h-[600px]">
            {/* Left Image */}
            <div
              ref={leftImageRef}
              className="absolute left-10 top-20 w-80 h-96 z-10"
              style={{ transformOrigin: 'center center' }}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={Dinnerware}
                  alt="Elegant dinnerware"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-serif">Timeless Elegance</h3>
                <p className="text-sm text-gray-500">Dinnerware Collection</p>
              </div>
            </div>

            {/* Center Image */}
            <div
              ref={centerImageRef}
              className="absolute left-1/2 -translate-x-1/2 top-32 w-96 h-[500px] z-20"
              style={{ transformOrigin: 'center center' }}
            >
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={Banner}
                  alt="Featured collection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-8 left-0 right-0 text-center text-white">
                  <h3 className="text-2xl font-serif mb-2">Featured Collection</h3>
                  <p className="text-sm">Where beauty meets function</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div
              ref={rightImageRef}
              className="absolute right-10 top-20 w-80 h-96 z-10"
              style={{ transformOrigin: 'center center' }}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={Glassware}
                  alt="Crystal glassware"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-serif">Crystal Clear</h3>
                <p className="text-sm text-gray-500">Glassware Collection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BloomSection;