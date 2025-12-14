import React, { useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { FaFacebook, FaLinkedin, FaInstagram } from 'react-icons/fa'; // Import icons from react-icons

const Footer = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const contentRef = useRef(null);

  useEffect(() => {
    if (inView) {
      gsap.from(contentRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
      });
    }
  }, [inView]);

  return (
    <footer ref={ref} className="py-10 bg-gray-900 text-gray-300 relative overflow-hidden" id="footer">
      <div className="absolute inset-0 animated-bg opacity-10"></div>
      <div ref={contentRef} className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Stay Connected</h2>
          <p className="mb-6 text-gray-400">
            Join us in revolutionizing tea farming. Follow us on our social media channels for updates.
          </p>
          <div className="flex justify-center space-x-6 mb-6">
            {/* Facebook Icon */}
            <a
              href="https://www.facebook.com/share/19xjs158BC/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-white transition-all duration-300"
            >
              <FaFacebook className="text-2xl" />
            </a>
            {/* LinkedIn Icon */}
            <a
              href="https://www.linkedin.com/company/evertea/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-white transition-all duration-300"
            >
              <FaLinkedin className="text-2xl" />
            </a>
            {/* Instagram Icon */}
            <a
              href="https://www.instagram.com/evertea1.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-white transition-all duration-300"
            >
              <FaInstagram className="text-2xl" />
            </a>
          </div>
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} EverTea. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;