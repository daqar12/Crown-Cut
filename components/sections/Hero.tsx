import { Button } from "@/components/ui/Button";
import * as motion from "framer-motion/client";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 md:bg-black/50" />
      </div>

      <div className="container relative z-10 px-6 text-center text-white">
        <motion.h5 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-accent text-gold uppercase tracking-[0.2em] mb-4"
        >
          Est. 2024
        </motion.h5>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl lg:text-9xl font-bold mb-6 leading-tight"
        >
          Precision & <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">Prestige</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-body text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
        >
          Experience the art of traditional barbering with a modern touch. 
          Where every cut is a masterpiece crafted just for you.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg">
            Book Appointment
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black hover:border-white">
            View Services
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
