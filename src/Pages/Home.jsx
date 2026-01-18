import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '../components/UI/MagneticButton';
import Marquee from '../components/UI/Marquee';
import BloomSection from '../components/UI/BloomSection';
import Dinnerware from '../assets/Images/Dinnerwear.png';
import Glassware from '../assets/Images/Glassware.png';
import Banner from '../assets/Images/Banner.jpg';

gsap.registerPlugin(ScrollTrigger);

// Fade-up reveal component
const FadeUpReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile device
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Only apply parallax on desktop
    if (!isMobile) {
      const heroImage = heroRef.current?.querySelector('.hero-image');
      if (heroImage) {
        gsap.to(heroImage, {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          }
        });
      }
    }

    // Story section reveal (works on all devices)
    const storyImages = storyRef.current?.querySelectorAll('.story-image');
    if (storyImages) {
      storyImages.forEach((img) => {
        gsap.fromTo(img,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: img,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      });
    }
  }, [isMobile]);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* 1. Hero Section with Parallax */}
      <section 
        ref={heroRef} 
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 scale-110">
          <div className="hero-image w-full h-full">
            <img 
              src={Banner}
              alt="Premium homeware collection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60"></div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif leading-tight mb-4 md:mb-6">
              Start where you are.
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl md:text-2xl mb-8 md:mb-10 font-light tracking-wide"
          >
            Little updates, lasting rituals.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <MagneticButton>
              <Link
                to="/shop"
                className="inline-block px-8 md:px-10 py-3 md:py-4 bg-white text-black text-xs md:text-sm font-medium tracking-[0.2em] uppercase hover:bg-opacity-90 transition-all duration-300"
              >
                Shop Now
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Scroll indicator - hidden on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-5 h-8 md:w-6 md:h-10 border-2 border-white rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-1 h-1 md:w-1.5 md:h-1.5 bg-white rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Marquee Section */}
      <section className="py-8 md:py-12 bg-black text-white">
        <Marquee speed={isMobile ? 30 : 50}>
          <span className="text-lg md:text-2xl mx-6 md:mx-8">Thoughtfully Made</span>
          <span className="text-lg md:text-2xl mx-6 md:mx-8">•</span>
          <span className="text-lg md:text-2xl mx-6 md:mx-8">Sustainably Crafted</span>
          <span className="text-lg md:text-2xl mx-6 md:mx-8">•</span>
          <span className="text-lg md:text-2xl mx-6 md:mx-8">Built to Last</span>
          <span className="text-lg md:text-2xl mx-6 md:mx-8">•</span>
        </Marquee>
      </section>

      {/* 3. Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-32">
        <FadeUpReveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-3 md:mb-4">
            Shop by category
          </h2>
        </FadeUpReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-10 md:mt-16">
          <FadeUpReveal delay={0.1}>
            <Link to="/shop/dinnerware" className="group block">
              <div className="relative overflow-hidden aspect-[3/4] md:aspect-[4/5] mb-4 md:mb-6 rounded-lg">
                <motion.img
                  src={Dinnerware}
                  alt="Dinnerware"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: isMobile ? 1 : 1.05 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <h3 className="text-xl md:text-2xl font-serif mb-1 md:mb-2 group-hover:opacity-70 transition-opacity">
                Dinnerware
              </h3>
              <p className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                View Collection →
              </p>
            </Link>
          </FadeUpReveal>

          <FadeUpReveal delay={0.2}>
            <Link to="/shop/glassware" className="group block">
              <div className="relative overflow-hidden aspect-[3/4] md:aspect-[4/5] mb-4 md:mb-6 rounded-lg">
                <motion.img
                  src={Glassware}
                  alt="Glassware"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: isMobile ? 1 : 1.05 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <h3 className="text-xl md:text-2xl font-serif mb-1 md:mb-2 group-hover:opacity-70 transition-opacity">
                Glassware
              </h3>
              <p className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                View Collection →
              </p>
            </Link>
          </FadeUpReveal>
        </div>
      </section>

      {/* 4. Bloom in Colors Section */}
      <BloomSection />

      {/* 5. Story Section with Image Reveals */}
      <section ref={storyRef} className="bg-neutral-50 py-16 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center mb-16 md:mb-24">
            <FadeUpReveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-4 md:mb-6">
                Shape your home's story.
              </h2>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                Every piece in your home tells a story. From the morning coffee ritual to 
                evening gatherings, our thoughtfully crafted homewares become part of your 
                daily narrative.
              </p>
            </FadeUpReveal>

            <div className="story-image overflow-hidden rounded-lg md:rounded-2xl">
              <img
                src={Dinnerware}
                alt="Homeware story"
                className="w-full h-80 sm:h-96 md:h-[600px] object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <FadeUpReveal delay={0}>
              <div className="story-image overflow-hidden rounded-lg md:rounded-2xl mb-4 md:mb-6">
                <img
                  src={Banner}
                  alt="Craftsmanship"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl font-serif mb-1 md:mb-2">
                Pieces that last a lifetime.
              </h3>
              <p className="text-xs md:text-sm text-gray-600">Built with care, made to endure.</p>
            </FadeUpReveal>

            <FadeUpReveal delay={0.1}>
              <div className="story-image overflow-hidden rounded-lg md:rounded-2xl mb-4 md:mb-6">
                <img
                  src={Glassware}
                  alt="Design"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl font-serif mb-1 md:mb-2">
                A time, where you are.
              </h3>
              <p className="text-xs md:text-sm text-gray-600">Creating moments that matter.</p>
            </FadeUpReveal>

            <FadeUpReveal delay={0.2}>
              <div className="story-image overflow-hidden rounded-lg md:rounded-2xl mb-4 md:mb-6">
                <img
                  src={Dinnerware}
                  alt="Sustainability"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl font-serif mb-1 md:mb-2">
                A secret life near guests.
              </h3>
              <p className="text-xs md:text-sm text-gray-600">Details that spark conversation.</p>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* 6. Philosophy Section */}
      <section className="bg-black text-white py-16 md:py-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUpReveal>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mb-6 md:mb-8 leading-tight px-4">
              We only partner with makers who put the earth, and its people, first.
            </h2>
            <p className="text-base md:text-lg text-gray-400 mb-8 md:mb-12 px-4">
              Every product is thoughtfully sourced from artisans and manufacturers 
              committed to sustainable practices and fair labor.
            </p>
            <MagneticButton>
              <Link
                to="/about"
                className="inline-block px-6 md:px-8 py-3 md:py-4 border border-white text-xs md:text-sm font-medium tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
              >
                Our Story
              </Link>
            </MagneticButton>
          </FadeUpReveal>
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FadeUpReveal>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-3 md:mb-4">
              Pull up a seat.
            </h2>
            <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8">
              Get the inside scoop on new products, sales, and stories from the makers.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 md:px-6 py-3 md:py-4 border border-gray-300 focus:outline-none focus:border-black transition-colors text-sm md:text-base"
              />
              <button
                type="submit"
                className="px-6 md:px-8 py-3 md:py-4 bg-black text-white text-xs md:text-sm font-medium tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors whitespace-nowrap"
              >
                Join
              </button>
            </form>
          </FadeUpReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;