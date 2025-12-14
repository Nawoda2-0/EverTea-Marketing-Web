import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { X } from "lucide-react"; // Import the close icon
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

const images = [
  { url: "/1.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/2.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/3.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/4.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/5.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/6.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/7.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/8.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/9.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/10.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/11.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
  { url: "/12.jpg", title: "Site Visit-2025", description: "Visited Tea Research Institute to gather valuable information from experts" },
];

const highlights = [
  { url: "/6.jpg", title: "With the Talented Mis. Kalpani Yapa" },
  { url: "/2.jpg", title: "Special Meeting with Prof. Noel Piyasundara" },
  { url: "/9.jpg", title: "Inspiring Moments with Prof. Jeevika Rajendran" },
];

// Selected images for the bento box layout
const bentoImages = [
  { url: "/3.jpg", title: "Tea Fields", size: "large" },
  { url: "/7.jpg", title: "Laboratory Research", size: "small" },
  { url: "/11.jpg", title: "Tea Processing", size: "small" },
  { url: "/5.jpg", title: "Expert Consultation", size: "medium" },
  { url: "/10.jpg", title: "Expert Consultation", size: "medium" },
  { url: "/1.jpg", title: "Expert Consultation", size: "small" },
  { url: "/2.jpg", title: "Expert Consultation", size: "medium" },
];

const Gallery = () => {
  const galleryRef = useRef(null);
  const highlightRef = useRef(null);
  const bentoRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null); // State to track the selected image

  useEffect(() => {
    gsap.fromTo(
      galleryRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: galleryRef.current } }
    );

    gsap.fromTo(
      highlightRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: highlightRef.current } }
    );

    // Animation for bento box section
    gsap.fromTo(
      bentoRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: bentoRef.current } }
    );

    // Staggered animation for bento box items
    gsap.fromTo(
      ".bento-item",
      { opacity: 0, scale: 0.9 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "back.out(1.5)",
        scrollTrigger: { 
          trigger: bentoRef.current,
          start: "top 80%"
        } 
      }
    );
  }, []);

  // Function to open the modal with the selected image
  const openModal = (imageUrl: string) => {
    setSelectedImage(imageUrl);
  };

  // Function to close the modal
  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section id="gallery" className="relative py-12 px-4 sm:px-6 bg-gray-900 rounded-2xl shadow-lg overflow-hidden mx-4 sm:mx-8 md:mx-12 lg:mx-20">
      {/* Header */}
      <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white mb-8 sm:mb-16">
        Our <span className="text-amber-400">Gallery</span>
      </h2>

      {/* Image Slider */}
      <div ref={galleryRef}>
        <Swiper
          modules={[Autoplay, EffectCoverflow, Pagination]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView={1}
          breakpoints={{
            480: { slidesPerView: 1.2 },
            640: { slidesPerView: 1.3 },
            768: { slidesPerView: 1.5 }
          }}
          loop
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          coverflowEffect={{ 
            rotate: 10, 
            stretch: 0, 
            depth: 100, 
            modifier: 1, 
            slideShadows: true 
          }}
          pagination={{ 
            clickable: true,
            dynamicBullets: true 
          }}
          className="w-full max-w-4xl mx-auto"
        >
          {images.map((image, index) => (
            <SwiperSlide 
              key={index} 
              className="relative bg-gray-800 rounded-xl overflow-hidden shadow-xl transform transition-transform hover:scale-105 cursor-pointer"
              onClick={() => openModal(image.url)} // Add click event to open modal
            >
              {/* Fixed height container with proper aspect ratio */}
              <div className="h-48 sm:h-64 w-full">
                <img 
                  src={image.url} 
                  alt={image.title} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-3 sm:p-4 text-white">
                <h3 className="text-base sm:text-lg font-semibold truncate">{image.title}</h3>
                <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">{image.description}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Highlights Section */}
      <div ref={highlightRef} className="mt-12 sm:mt-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-lime-300 mb-6 sm:mb-8">Highlights</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="relative bg-gray-800 rounded-xl overflow-hidden shadow-xl transform transition-transform hover:rotate-3 hover:scale-110 cursor-pointer"
              onClick={() => openModal(highlight.url)} // Add click event to open modal
            >
              {/* Fixed height container */}
              <div className="h-48 sm:h-56 w-full">
                <img 
                  src={highlight.url} 
                  alt={highlight.title} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-3 sm:p-4 text-white">
                <h3 className="text-base sm:text-lg font-semibold truncate">{highlight.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* See More Section - Bento Box Layout */}
      <div ref={bentoRef} className="mt-16 mb-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-amber-400 mb-8">
          See <span className="text-white">More</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {/* Large Item - Spans 2 columns and 2 rows */}
          <div 
            className="bento-item col-span-2 row-span-2 relative bg-gray-800 rounded-lg overflow-hidden shadow-xl group cursor-pointer"
            onClick={() => openModal(bentoImages[0].url)} // Add click event to open modal
          >
            <div className="h-full w-full overflow-hidden">
              <img 
                src={bentoImages[0].url}
                alt={bentoImages[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-lg font-semibold">{bentoImages[0].title}</h3>
              </div>
            </div>
          </div>
          
          {/* Small Item 1 */}
          <div 
            className="bento-item relative bg-gray-800 rounded-lg overflow-hidden shadow-xl group cursor-pointer"
            onClick={() => openModal(bentoImages[1].url)} // Add click event to open modal
          >
            <div className="h-full w-full overflow-hidden">
              <img 
                src={bentoImages[1].url}
                alt={bentoImages[1].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-sm font-semibold">{bentoImages[1].title}</h3>
              </div>
            </div>
          </div>
          
          {/* Small Item 2 */}
          <div 
            className="bento-item relative bg-gray-800 rounded-lg overflow-hidden shadow-xl group cursor-pointer"
            onClick={() => openModal(bentoImages[2].url)} // Add click event to open modal
          >
            <div className="h-full w-full overflow-hidden">
              <img 
                src={bentoImages[2].url}
                alt={bentoImages[2].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-sm font-semibold">{bentoImages[2].title}</h3>
              </div>
            </div>
          </div>
          
          {/* Medium Item 1 */}
          <div 
            className="bento-item col-span-2 relative bg-gray-800 rounded-lg overflow-hidden shadow-xl group cursor-pointer"
            onClick={() => openModal(bentoImages[3].url)} // Add click event to open modal
          >
            <div className="h-full w-full overflow-hidden">
              <img 
                src={bentoImages[3].url}
                alt={bentoImages[3].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-sm sm:text-base font-semibold">{bentoImages[3].title}</h3>
              </div>
            </div>
          </div>

          {/* Small Item 1 */}
          <div 
            className="bento-item relative bg-gray-800 rounded-lg overflow-hidden shadow-xl group cursor-pointer"
            onClick={() => openModal(bentoImages[4].url)} // Add click event to open modal
          >
            <div className="h-full w-full overflow-hidden">
              <img 
                src={bentoImages[4].url}
                alt={bentoImages[4].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-sm font-semibold">{bentoImages[4].title}</h3>
              </div>
            </div>
          </div>
          
          {/* Small Item 2 */}
          <div 
            className="bento-item relative bg-gray-800 rounded-lg overflow-hidden shadow-xl group cursor-pointer"
            onClick={() => openModal(bentoImages[5].url)} // Add click event to open modal
          >
            <div className="h-full w-full overflow-hidden">
              <img 
                src={bentoImages[5].url}
                alt={bentoImages[5].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-sm font-semibold">{bentoImages[5].title}</h3>
              </div>
            </div>
          </div>
          
          {/* Medium Item 1 */}
          <div 
            className="bento-item col-span-2 relative bg-gray-800 rounded-lg overflow-hidden shadow-xl group cursor-pointer"
            onClick={() => openModal(bentoImages[6].url)} // Add click event to open modal
          >
            <div className="h-full w-full overflow-hidden">
              <img 
                src={bentoImages[6].url}
                alt={bentoImages[6].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-sm sm:text-base font-semibold">{bentoImages[6].title}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={closeModal}>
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

export default Gallery;