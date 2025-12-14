import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Award, FileText, Info, X } from 'lucide-react';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Achievements: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const illustrationRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  // All event photos
  const allPhotos = [
    "H1.jpg",
    "H2.jpg",
    "H3.jpg",
    "H4.jpg",
    "H5.jpg",
    "H6.jpg",
  ];

  // Initial photos to show
  const initialPhotos = allPhotos.slice(0, 4);

  useEffect(() => {
    if (!sectionRef.current || !illustrationRef.current) return;

    // Main section animations
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
      },
    });

    timeline
      .fromTo(
        '.achievements-title',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
      .fromTo(
        '.achievement-item',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        '.event-photo',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.7)' },
        '-=0.6'
      );

    // Advanced 3D illustration animation
    const illustrationTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: illustrationRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      }
    });

    illustrationTimeline
      .fromTo(
        '.trophy-container',
        { 
          x: -100,
          opacity: 0,
          scale: 0.8,
          rotationY: -45,
        },
        { 
          x: 0,
          opacity: 1,
          scale: 1,
          rotationY: 0,
          duration: 2,
          ease: 'power2.out',
        }
      )
      .fromTo(
        '.glow-effect',
        {
          opacity: 0,
          scale: 0.5,
        },
        {
          opacity: 0.6,
          scale: 1.2,
          duration: 1.5,
          ease: 'power2.out',
        },
        '-=1.5'
      );

    // Floating animation (continuous)
    gsap.to('.trophy-illustration', {
      y: '15px',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });

    // Clean up
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Effect for when new photos are shown
  useEffect(() => {
    if (showAllPhotos) {
      gsap.fromTo(
        '.additional-photo',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.7)' }
      );
    }
  }, [showAllPhotos]);

  // Custom hover animation
  useEffect(() => {
    if (isHovering) {
      gsap.to('.trophy-illustration', {
        rotationY: 15,
        scale: 1.1,
        duration: 0.5,
        ease: 'power2.out'
      });
      gsap.to('.glow-effect', {
        opacity: 0.8,
        scale: 1.3,
        duration: 0.5
      });
    } else {
      gsap.to('.trophy-illustration', {
        rotationY: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power2.out'
      });
      gsap.to('.glow-effect', {
        opacity: 0.6,
        scale: 1.2,
        duration: 0.5
      });
    }
  }, [isHovering]);

  const openModal = (image: string) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const handleViewMorePhotos = () => {
    setShowAllPhotos(true);
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden" id="achievements">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.1),transparent_50%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <h2 className="achievements-title text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Our <span className="text-yellow-500">Achievements</span>
          </h2>
          
          {/* Two-column layout for achievement details and photos */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Achievement details column WITH 3D image at top */}
            <div className="lg:col-span-5 space-y-6">

            
            <div className="achievement-item group p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:bg-gray-800/70 transition-all duration-300">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Award size={24} className="text-yellow-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">Hult Prize OnCampus Finals</h3>
                    <p className="text-gray-400">
                      We proudly won the Hult Prize OnCampus Finals, showcasing our innovative solution for sustainable tea farming.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3D Trophy Illustration - Now at the top of left column */}
              <div 
                ref={illustrationRef} 
                className="trophy-container w-full max-w-full mx-auto mb-8 perspective-1000 transform-gpu relative z-10"
                style={{ perspective: '1500px' }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div 
                  className="trophy-illustration relative transition-all duration-500 ease-out transform-gpu"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <img 
                    src="Achieve.png" 
                    alt="Achievement Trophy" 
                    className="w-full h-auto drop-shadow-2xl"
                  />
                  
                 
                  
                  {/* Particle effects (decorative) */}
                  <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-300 rounded-full opacity-80 animate-ping"></div>
                  <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-yellow-300 rounded-full opacity-80 animate-ping animation-delay-300"></div>
                  <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-yellow-300 rounded-full opacity-80 animate-ping animation-delay-700"></div>
                </div>
              </div>

              
              
            </div>
            
            {/* Event photos column */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Show either initial photos or all photos based on state */}
                {(showAllPhotos ? allPhotos : initialPhotos).map((photo, index) => (
                  <div
                    key={index}
                    // Add 'additional-photo' class to photos that appear when "View More" is clicked
                    className={`event-photo ${index >= initialPhotos.length ? 'additional-photo' : ''} group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer`}
                    onClick={() => openModal(photo)}
                  >
                    <img
                      src={photo}
                      alt={`Hult Prize Event Photo ${index + 1}`}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white text-lg font-semibold">View Photo</span>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* View more button - Only show if not all photos are visible */}
              {!showAllPhotos && (
                <div className="mt-6 text-center">
                  <button
                    className="px-6 py-3 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 rounded-lg transition-colors duration-300"
                    onClick={handleViewMorePhotos}
                  >
                    View More Photos
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="relative max-w-4xl w-full">
            <img
              src={selectedImage}
              alt="Selected Event Photo"
              className="w-full h-auto rounded-lg"
            />
            <button
              onClick={closeModal}
              className="absolute -top-10 right-0 p-2 text-white hover:text-yellow-500 transition-colors duration-300"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;