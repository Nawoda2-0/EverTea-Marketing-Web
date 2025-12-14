import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Leaf, Target, Eye, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
      }
    });

    timeline
      .fromTo('.section-title',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
      .fromTo('.why-evertea',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4'
      )
      .fromTo('.feature-card',
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.2, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.2'
      )
      .fromTo('.vision-mission-card',
        { opacity: 0, x: -30, rotateY: -20 },
        { opacity: 1, x: 0, rotateY: 0, stagger: 0.3, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handleMouseMove = (e, card) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 10;
    const y = (e.clientY - rect.top - rect.height / 2) / 10;
    
    gsap.to(card, {
      rotateY: x,
      rotateX: -y,
      transformPerspective: 1000,
      duration: 0.4,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = (card) => {
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.4,
      ease: 'power2.out'
    });
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden" id="about">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <h2 className="section-title text-4xl md:text-5xl font-bold text-center text-white mb-16">
            About <span className="text-emerald-500">EverTea</span>
          </h2>
          
          {/* Why EverTea Section */}
          <div className="why-evertea mb-20 text-center max-w-3xl mx-auto">
            <div className="inline-block p-2 px-4 bg-emerald-500/10 rounded-full text-emerald-400 font-semibold mb-6">
              Why Choose EverTea?
            </div>
            <p className="text-xl text-gray-300 leading-relaxed">
              EverTea is designed to help tea farmers optimize their plantations through data-driven insights, 
              financial tracking, and expert advice. We combine technology with traditional farming wisdom.
            </p>
          </div>
          
          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: Leaf,
                title: "Sustainable Approach",
                description: "We promote eco-friendly farming practices"
              },
              {
                icon: Target,
                title: "Data-Driven Insights",
                description: "Make informed decisions with real-time analytics"
              },
              {
                icon: Eye,
                title: "Expert Guidance",
                description: "Access to agricultural specialists"
              }
            ].map((feature, index) => (
              <div key={index} className="feature-card group p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:bg-gray-800/70 transition-all duration-300">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon size={24} className="text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
          
          {/* Mission & Vision Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Our Mission",
                description: "Empowering tea growers with cutting-edge technology for better yields and sustainable farming practices that benefit both farmers and the environment.",
                color: "from-emerald-600/20 to-blue-600/20"
              },
              {
                title: "Our Vision",
                description: "Transforming traditional tea farming into a smart, efficient, and profitable industry while preserving the rich heritage of tea cultivation.",
                color: "from-purple-600/20 to-pink-600/20"
              }
            ].map((card, index) => (
              <div
                key={index}
                className="vision-mission-card relative group"
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
              >
                <div className={`
                  p-8 rounded-2xl
                  bg-gradient-to-br ${card.color}
                  backdrop-blur-sm
                  border border-gray-700/50
                  transform transition-all duration-300
                  hover:border-gray-600/50
                  hover:shadow-2xl
                `}>
                  <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
                    {card.title}
                    <ChevronRight size={20} className="text-emerald-400 group-hover:translate-x-1 transition-transform duration-300" />
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {card.description}
                  </p>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;