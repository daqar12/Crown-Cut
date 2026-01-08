"use client";

import { Section } from "@/components/ui/Section";
import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop",
    alt: "Premium barbershop interior with leather chairs and vintage decor",
    category: "Interior",
  },
  {
    id: 2,
    src: "https://i.pinimg.com/736x/92/45/f3/9245f3854519bd1bad893a77fcb37c9e.jpg",
    alt: "Master barber performing precision haircut with professional tools",
    category: "Haircut",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop",
    alt: "Traditional straight razor shave with hot towel treatment",
    category: "Shave",
  },
  {
    id: 4,
    src: "https://i.pinimg.com/1200x/4e/fc/99/4efc998fc105fe3709f41f746e46abcb.jpg",
    alt: "Modern barber station with professional lighting and equipment",
    category: "Workspace",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1532710093739-9470acff878f?q=80&w=2070&auto=format&fit=crop",
    alt: "Client receiving detailed beard trim and styling consultation",
    category: "Beard Care",
  },
  {
    id: 6,
    src: "https://images.pexels.com/photos/7447132/pexels-photo-7447132.jpeg",
    alt: "Barber demonstrating expert fading technique on modern hairstyle",
    category: "Fading",
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Interior", "Haircut", "Shave", "Beard Care", "Fading", "Workspace"];

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(prev => 
        prev === 0 ? galleryImages.length - 1 : prev! - 1
      );
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(prev => 
        prev === galleryImages.length - 1 ? 0 : prev! + 1
      );
    }
  };

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "unset";
  };

  return (
    <>
      <Section id="gallery" className="bg-background/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-gold" />
              <span className="font-accent text-gold uppercase tracking-widest text-sm font-medium">
                Visual Showcase
              </span>
              <div className="w-8 h-px bg-gold" />
            </div>
            
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Masterful Craftsmanship
              <span className="block text-gold mt-2">In Every Detail</span>
            </h2>
            
            <p className="text-foreground/70 max-w-2xl mx-auto text-lg font-body leading-relaxed">
              Explore our portfolio of precision cuts, luxurious treatments, and the refined atmosphere 
              that defines the Crown Cut experience.
            </p>
            
            <div className="w-20 h-1 bg-gold mx-auto mt-8" />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-slide-up">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-full font-accent text-sm uppercase tracking-wider transition-all duration-300 ${
                  filter === category
                    ? "bg-gold text-primary shadow-lg shadow-gold/20"
                    : "text-foreground/70 hover:text-gold border border-border hover:border-gold/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-xl cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => openLightbox(index)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-accent text-white text-lg uppercase tracking-wider">
                            {image.category}
                          </h3>
                          <p className="text-white/80 text-sm mt-1 line-clamp-2">
                            {image.alt}
                          </p>
                        </div>
                        <div className="bg-gold text-primary p-3 rounded-full shadow-lg">
                          <Maximize2 className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/30 rounded-xl transition-all duration-500 pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border">
            <div className="text-center">
              <div className="font-heading text-4xl text-gold mb-2">1000+</div>
              <div className="font-accent text-foreground/70 uppercase tracking-wider text-sm">
                Happy Clients
              </div>
            </div>
            <div className="text-center">
              <div className="font-heading text-4xl text-gold mb-2">15+</div>
              <div className="font-accent text-foreground/70 uppercase tracking-wider text-sm">
                Master Barbers
              </div>
            </div>
            <div className="text-center">
              <div className="font-heading text-4xl text-gold mb-2">10+</div>
              <div className="font-accent text-foreground/70 uppercase tracking-wider text-sm">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="font-heading text-4xl text-gold mb-2">50+</div>
              <div className="font-accent text-foreground/70 uppercase tracking-wider text-sm">
                Awards Won
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/95 backdrop-blur-sm animate-fade-in">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-10 text-white hover:text-gold transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={handlePrevious}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 z-10 text-white hover:text-gold transition-colors p-3 rounded-full bg-white/10 backdrop-blur-sm"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 z-10 text-white hover:text-gold transition-colors p-3 rounded-full bg-white/10 backdrop-blur-sm"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="relative w-full max-w-6xl aspect-[16/10]">
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              fill
              className="object-contain rounded-lg"
              priority
            />
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-8 rounded-b-lg">
              <div className="max-w-2xl mx-auto text-center">
                <div className="inline-block bg-gold text-primary px-4 py-1 rounded-full text-sm font-accent uppercase tracking-wider mb-3">
                  {galleryImages[selectedImage].category}
                </div>
                <p className="text-white text-lg font-body">
                  {galleryImages[selectedImage].alt}
                </p>
                <div className="text-white/60 text-sm mt-2">
                  {selectedImage + 1} / {galleryImages.length}
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
            {galleryImages.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(index)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImage === index
                    ? "border-gold scale-110"
                    : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}