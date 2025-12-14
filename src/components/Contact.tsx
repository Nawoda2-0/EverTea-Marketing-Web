import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Mail, Send, MapPin, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
      }
    });

    timeline
      .fromTo('.contact-title',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
      .fromTo('.contact-card',
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.2, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.4'
      )
      .fromTo('.form-card',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    // Construct the mailto link
    const subject = `Message from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0AMessage: ${message}`;
    const mailtoLink = `mailto:info@evertea.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open the default email client
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <h2 className="contact-title text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Connect <span className="text-emerald-500">With Us</span>
          </h2>
          
          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: Mail,
                title: "Email Us",
                description: "info@evertea.com",
                color: "bg-emerald-500/10"
              },
              {
                icon: MapPin,
                title: "Visit Us",
                description: "57 Ramakrishna Rd, Colombo 00600",
                color: "bg-blue-500/10"
              },
              {
                icon: Phone,
                title: "Call Us",
                description: "+94 71 036 6849",
                color: "bg-purple-500/10"
              }
            ].map((card, index) => (
              <div
                key={index}
                className="contact-card group p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:bg-gray-800/70 transition-all duration-300"
              >
                <div className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon size={24} className="text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{card.title}</h3>
                <p className="text-gray-400">{card.description}</p>
              </div>
            ))}
          </div>
          
          {/* Form Card */}
          <div
            className="form-card relative group p-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-gray-600/50 hover:shadow-2xl transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
              Send Us a Message
              <Send size={20} className="text-emerald-400 group-hover:translate-x-1 transition-transform duration-300" />
            </h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="w-full p-3 bg-gray-700/50 rounded-lg border border-gray-600/50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 outline-none text-white placeholder-gray-400 transition-all duration-300"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className="w-full p-3 bg-gray-700/50 rounded-lg border border-gray-600/50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 outline-none text-white placeholder-gray-400 transition-all duration-300"
                  required
                />
              </div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                className="w-full p-3 bg-gray-700/50 rounded-lg border border-gray-600/50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 outline-none text-white placeholder-gray-400 transition-all duration-300"
                required
              />
              <button
                type="submit"
                className="w-full py-3 bg-emerald-500/10 text-emerald-400 font-semibold rounded-lg border border-emerald-400/50 hover:bg-emerald-500/20 hover:border-emerald-400 hover:text-white transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;