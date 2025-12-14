import React, { useEffect, useRef } from 'react';
import { LineChart, DollarSign, Sprout, PieChart, Users, Zap, HeartPulse } from 'lucide-react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { 
    icon: LineChart, 
    title: 'Growth Tracker', 
    description: 'Monitor and compare plantation growth in real-time',
    color: 'from-green-500 to-green-300'
  },

  { 
    icon: Sprout, 
    title: 'Fertilizer Advice', 
    description: 'Provide customized soil health recommendations',
    color: 'from-blue-500 to-blue-300'
  },
  { 
    icon: PieChart, 
    title: 'Financial Tracker', 
    description: 'Track expenses and revenues for better profitability',
    color: 'from-purple-500 to-purple-300'
  },
  { 
    icon: Users, 
    title: 'Expert Involvement', 
    description: 'Connect farmers with specialists for professional advice',
    color: 'from-red-500 to-red-300'
  },
  { 
    icon: Zap, 
    title: 'Real-Time Instructions', 
    description: 'Provide instant guidance based on plantation conditions',
    color: 'from-pink-500 to-pink-300'
  },
  { 
    icon: HeartPulse, 
    title: 'Disease Identifier', 
    description: 'Identify and treat plant diseases quickly',
    color: 'from-indigo-500 to-indigo-300'
  }
];

const Features = () => {
  const sectionRef = useRef(null);
  const featureRefs = useRef([]);

  useEffect(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 80%',
      }
    });

    featureRefs.current.forEach((feature, index) => {
      timeline.fromTo(
        feature,
        { opacity: 0, y: 50, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
        index * 0.2
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden " id="features">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Key Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                ref={el => featureRefs.current[index] = el}
                key={index}
                className="relative group p-6 rounded-2xl bg-gray-800/80 backdrop-blur-sm border border-gray-700 transform transition-all duration-300 hover:scale-105 hover:-translate-y-2"
              >
                <div className={`w-16 h-16 mb-4 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12`}>
                  <Icon size={32} className="text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
