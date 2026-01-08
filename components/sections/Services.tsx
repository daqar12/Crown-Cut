"use client";

import { Section } from "@/components/ui/Section";
import { Scissors, Zap, Award, Crown, Sparkles, CheckCircle, Clock, Star } from "lucide-react";
import { useState } from "react";

const services = [
  {
    id: 1,
    title: "Classic Precision Cut",
    price: "$45",
    duration: "45min",
    description: "Expert haircut tailored to your facial structure, finished with hot towel neck shave and styling consultation.",
    icon: Scissors,
    features: ["Professional consultation", "Hot towel treatment", "Premium styling products", "Detailed neck trim"],
    popular: true,
    accent: "gold",
  },
  {
    id: 2,
    title: "Beard Masterclass",
    price: "$35",
    duration: "30min",
    description: "Professional shaping, trimming, and sculpting with premium beard oils and balms for perfect maintenance.",
    icon: Zap,
    features: ["Detailed shaping", "Premium beard oil", "Skin care", "Styling advice"],
    popular: false,
    accent: "bronze",
  },
  {
    id: 3,
    title: "Royal Straight Razor",
    price: "$40",
    duration: "50min",
    description: "Traditional hot towel shave with essential oils, facial massage, and skin revitalizing treatment.",
    icon: Award,
    features: ["Hot towel prep", "Essential oils", "Facial massage", "Aftershave care"],
    popular: false,
    accent: "gold",
  },
  {
    id: 4,
    title: "The Crown Experience",
    price: "$85",
    duration: "90min",
    description: "Ultimate grooming package including haircut, beard trim, facial massage, and premium styling.",
    icon: Crown,
    features: ["Full grooming", "Facial massage", "Premium products", "Style consultation"],
    popular: true,
    accent: "gold",
  },
];

export function Services() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <Section id="services" className="bg-background py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/3 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold" />
            <span className="font-accent text-gold uppercase tracking-widest text-sm font-medium">
              Excellence in Grooming
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>
          
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
            Curated Services
            <span className="block text-gold mt-4">For Discerning Gentlemen</span>
          </h2>
          
          <p className="text-foreground/70 max-w-3xl mx-auto text-lg font-body leading-relaxed mb-8">
            Each service is meticulously crafted to deliver exceptional results, combining traditional 
            techniques with modern expertise for an unparalleled grooming experience.
          </p>
          
          <div className="flex justify-center items-center gap-6">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-gold fill-gold" />
              <span className="font-accent text-foreground text-sm">Premium Quality</span>
            </div>
            <div className="w-2 h-2 bg-foreground/20 rounded-full" />
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-gold" />
              <span className="font-accent text-foreground text-sm">Expert Barbers</span>
            </div>
            <div className="w-2 h-2 bg-foreground/20 rounded-full" />
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-gold" />
              <span className="font-accent text-foreground text-sm">Luxury Experience</span>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="relative group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="bg-gradient-to-r from-gold to-bronze text-primary px-6 py-2 rounded-full shadow-lg font-accent text-sm uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Card Container */}
              <div className={`h-full relative overflow-hidden rounded-2xl transition-all duration-500 ${
                hoveredCard === service.id
                  ? 'shadow-2xl shadow-gold/10 scale-[1.02]'
                  : 'shadow-lg'
              }`}>
                {/* Card Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-background to-primary/5 border border-border" />
                
                {/* Accent Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  service.accent === 'gold' ? 'bg-gradient-to-b from-gold/5 to-transparent' : 'bg-gradient-to-b from-bronze/5 to-transparent'
                }`} />

                {/* Card Content */}
                <div className="relative p-8 h-full flex flex-col">
                  {/* Icon & Duration */}
                  <div className="flex justify-between items-start mb-8">
                    <div className={`p-4 rounded-2xl ${
                      service.accent === 'gold' 
                        ? 'bg-gold/10 text-gold' 
                        : 'bg-bronze/10 text-bronze'
                    }`}>
                      <service.icon className="w-8 h-8" />
                    </div>
                    <div className="flex items-center gap-2 text-foreground/60 text-sm">
                      <Clock className="w-4 h-4" />
                      <span className="font-accent">{service.duration}</span>
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div className="mb-6">
                    <h3 className="font-heading text-2xl text-foreground mb-3">
                      {service.title}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className={`font-heading text-4xl ${
                        service.accent === 'gold' ? 'text-gold' : 'text-bronze'
                      }`}>
                        {service.price}
                      </span>
                      <span className="text-foreground/60 font-body text-sm">/ session</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-foreground/70 font-body leading-relaxed mb-8 flex-grow">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3 mb-10">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          service.accent === 'gold' ? 'bg-gold' : 'bg-bronze'
                        }`} />
                        <span className="text-foreground/80 text-sm font-body">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full py-4 rounded-xl font-accent uppercase tracking-wider text-sm transition-all duration-300 group-hover:scale-105 ${
                    service.accent === 'gold'
                      ? 'bg-gold text-primary hover:shadow-lg hover:shadow-gold/30'
                      : 'bg-bronze text-primary hover:shadow-lg hover:shadow-bronze/30'
                  }`}>
                    Book Now
                  </button>
                </div>

                {/* Decorative Border */}
                <div className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-current transition-all duration-500 ${
                  service.accent === 'gold' ? 'group-hover:border-gold/20' : 'group-hover:border-bronze/20'
                }`} />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-2 -right-2 w-16 h-16 border border-gold/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute -bottom-2 -left-2 w-12 h-12 border border-gold/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100" />
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-gradient-to-r from-primary/5 to-background border border-border rounded-2xl p-8 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center md:text-left">
              <h4 className="font-accent text-foreground text-lg uppercase tracking-wider mb-4">
                Included with Every Service
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span className="text-foreground/80 font-body">Complimentary Consultation</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span className="text-foreground/80 font-body">Premium Product Samples</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold" />
                  <span className="text-foreground/80 font-body">Style Maintenance Tips</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-4">
                <Award className="w-8 h-8 text-gold" />
              </div>
              <h4 className="font-accent text-foreground text-lg uppercase tracking-wider mb-2">
                Certified Experts
              </h4>
              <p className="text-foreground/70 font-body text-sm">
                All barbers are professionally certified with 5+ years experience
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <h4 className="font-accent text-foreground text-lg uppercase tracking-wider mb-4">
                Need Help Choosing?
              </h4>
              <button className="group border border-border hover:border-gold text-foreground hover:text-gold px-8 py-3 rounded-full font-accent uppercase tracking-wider text-sm transition-all duration-300 inline-flex items-center gap-2">
                <span>Get Personalized Advice</span>
                <svg 
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Decoration */}
        <div className="flex justify-center mt-16">
          <div className="flex items-center gap-4">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-gold" />
            <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-gold" />
          </div>
        </div>
      </div>
    </Section>
  );
}