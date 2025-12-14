import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Download, ArrowDown } from "lucide-react";

const phrases = [
  "Grow smarter ",
  "Track better ",
  "maximize yield ",
  "with EverTea "
];

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const arrowRef = useRef(null);
  const textRef = useRef(null);
  const [text, setText] = useState("");

  useEffect(() => {
    const timeline = gsap.timeline();

    // Animate background gradient
    gsap.to(heroRef.current, {
      background: "linear-gradient(45deg, #1e3a8a, #065f46, #1e3a8a)",
      backgroundSize: "400% 400%",
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: "linear",
    });

    // Animate title
    timeline.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 }
    );

    // Animate subtitle
    timeline.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.5"
    );

    // Animate button
    timeline.fromTo(
      buttonRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.5"
    );

    // Animate arrow
    timeline.fromTo(
      arrowRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.5"
    );

    return () => {
      timeline.kill();
    };
  }, []);

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typeEffect = () => {
      const currentPhrase = phrases[phraseIndex];
      
      if (!isDeleting) {
        setText(currentPhrase.slice(0, charIndex));
        charIndex++;
      } else {
        setText(currentPhrase.slice(0, charIndex));
        charIndex--;
      }

      if (!isDeleting && charIndex === currentPhrase.length + 1) {
        isDeleting = true;
        setTimeout(typeEffect, 1000);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, 500);
      } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
      }
    };

    typeEffect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="min-h-screen relative flex items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 pt-16 overflow-hidden"
    >
      <div className="container mx-auto px-4 z-10 text-center">
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl font-bold text-white mb-6 ml-10 mr-10 mt-20"
        >
          Revolutionizing Tea Plantation with Smart Insights!
        </h1>

        <p ref={subtitleRef} className="text-xl md:text-5xl text-emerald-400  mb-12">
          <span ref={textRef}>{text}</span>
          <span className="animate-blink">|</span>
        </p>

        <div ref={buttonRef} className="space-y-6">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 
          rounded-full text-lg font-semibold flex items-center justify-center mx-auto gap-2
           transition-all hover:shadow-lg hover:shadow-emerald-500/20"
           onClick={() => window.scrollBy({ top: 400, behavior: "smooth" })}>
            <Download size={24} />
            Explore more
          </button>

          <div ref={arrowRef} className="animate-bounce flex justify-center">
            <ArrowDown size={32} className="text-emerald-500" />
          </div>
          <div>
            <img src="/mockup2.png" alt="" className="-mt-10 z-0 w-1000"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
