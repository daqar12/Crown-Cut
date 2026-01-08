import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import Image from "next/image";

export function About() {
  return (
    <Section 
      id="about" 
      className="bg-background relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Enhanced Image Gallery */}
        <div className="relative h-[600px] hidden lg:block group">
          {/* Main Image */}
          <div className="absolute top-0 right-10 w-80 h-96 rounded-lg overflow-hidden border border-border shadow-2xl z-10 group-hover:shadow-gold/20 transition-all duration-700 group-hover:scale-[1.02]">
            <div className="relative w-full h-full">
              <Image
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop"
                alt="Master barber at work"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
            {/* Image badge */}
            <div className="absolute -bottom-4 -left-4 bg-gold text-primary px-6 py-2 rounded-lg shadow-lg">
              <span className="font-accent text-sm tracking-widest">SINCE 2010</span>
            </div>
          </div>

          {/* Secondary Image */}
          <div className="absolute bottom-10 left-10 w-80 h-96 rounded-lg overflow-hidden border border-border/50 opacity-90 z-0 group-hover:opacity-100 transition-all duration-700 group-hover:translate-x-2">
            <div className="relative w-full h-full">
              <Image
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop"
                alt="Barbershop interior with premium ambiance"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-6 -left-6 w-24 h-24 border border-gold/30 rounded-full animate-pulse" />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-gold/20 rounded-full" />
        </div>

        {/* Enhanced Content Section */}
        <div className="space-y-10 animate-fade-in">
          {/* Section Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-gold" />
              <span className="font-accent text-gold uppercase tracking-widest text-sm font-medium">
                Our Legacy
              </span>
            </div>
            
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
              Where Tradition Meets
              <span className="block text-gold mt-2">Modern Elegance</span>
            </h2>
            
            <div className="flex items-center gap-4 pt-4">
              <div className="w-20 h-1 bg-gold" />
              <div className="w-10 h-1 bg-bronze" />
            </div>
          </div>

          {/* Content Body */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-foreground/80 leading-relaxed text-lg font-body animate-slide-up delay-100">
                <span className="font-semibold text-gold">Crown Cut Barbershop</span> was founded on the principle 
                that exceptional grooming is an art form. For over a decade, we've been crafting experiences that 
                transcend the ordinary haircut.
              </p>
              
              <div className="pl-6 border-l-2 border-gold/30 space-y-4">
                <p className="text-foreground/70 leading-relaxed">
                  Our master barbers combine time-honored techniques with contemporary precision, ensuring 
                  every client receives personalized attention and impeccable results.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  From classic scissor cuts to modern fades and luxury hot towel shaves, we're dedicated to 
                  elevating your style while honoring the rich tradition of barbering.
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  <h4 className="font-accent text-foreground text-sm uppercase tracking-wider">
                    Expert Barbers
                  </h4>
                </div>
                <p className="text-foreground/60 text-sm">
                  10+ years average experience
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  <h4 className="font-accent text-foreground text-sm uppercase tracking-wider">
                    Premium Tools
                  </h4>
                </div>
                <p className="text-foreground/60 text-sm">
                  Professional-grade equipment
                </p>
              </div>
            </div>

            {/* CTA Section */}
            <div className="pt-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <Button 
                variant="primary" 
                className="bg-gold text-primary hover:bg-gold/90 hover:scale-105 transition-all duration-300 animate-scale-in"
              >
                Book an Appointment
              </Button>
              <Button 
                variant="ghost" 
                className="group border border-border hover:border-gold/50 transition-colors"
              >
                <span>Our Story</span>
                <svg 
                  className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
    </Section>
  );
}