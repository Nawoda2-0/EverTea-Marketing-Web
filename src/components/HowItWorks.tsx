import React, { useEffect, useRef } from 'react';
import { Download, Leaf, LineChart, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Download,
    title: 'Download & Setup',
    description: 'Download EverTea and create your account',
    color: 'from-emerald-600 to-emerald-400'
  },
  {
    icon: Leaf,
    title: 'Enter Details',
    description: 'Input your plantation details and data',
    color: 'from-blue-600 to-blue-400'
  },
  {
    icon: LineChart,
    title: 'Track & Monitor',
    description: 'Get insights and track growth in real-time',
    color: 'from-purple-600 to-purple-400'
  },
  {
    icon: TrendingUp,
    title: 'Improve & Grow',
    description: 'Maximize profits with data-driven decisions',
    color: 'from-pink-600 to-pink-400'
  }
];

const HowItWorks = () => {
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);
  const connectorsRef = useRef([]);

  useEffect(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
        end: 'bottom 80%',
      }
    });

    // Animate title
    timeline.fromTo('.section-title',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 }
    );

    // Animate each step
    stepsRef.current.forEach((step, index) => {
      timeline.fromTo(step,
        { 
          opacity: 0,
          y: 50,
          scale: 0.8
        },
        { 
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)'
        },
        index * 0.2 + 0.3
      );
    });

    // Animate connectors
    connectorsRef.current.forEach((connector, index) => {
      timeline.fromTo(connector,
        { width: '0%' },
        { width: '100%', duration: 0.6 },
        index * 0.2 + 0.5
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden" id="how-it-works">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="section-title text-4xl font-bold text-center text-white mb-20">
          How It Works
        </h2>
        
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <div
                  ref={el => stepsRef.current[index] = el}
                  className="relative group w-full lg:w-100"
                >
                  {/* Card */}
                  <div className="relative z-10 p-6 rounded-2xl bg-gray-800/80 backdrop-blur-sm border border-gray-700 
                                transform transition-all duration-300 hover:scale-105 hover:-translate-y-2">
                    {/* Step number */}
                    <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 
                                  border border-gray-600 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    
                    {/* Icon */}
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${step.color} 
                                  flex items-center justify-center transform transition-transform duration-300 
                                  group-hover:scale-110 group-hover:rotate-12`}>
                      <step.icon size={32} className="text-white" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-semibold text-white text-center mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-center">
                      {step.description}
                    </p>
                  </div>
                </div>
                
                {/* Connector */}
                {index < steps.length - 1 && (
                  <div 
                    ref={el => connectorsRef.current[index] = el}
                    className="hidden lg:block w-16 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;