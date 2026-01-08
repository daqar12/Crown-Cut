"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { useState, FormEvent } from "react";

export function Booking() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        setIsSubmitting(false);
        setSuccess(true);
    }, 1500);
  };

  return (
    <Section id="booking" className="bg-charcoal text-white relative overflow-hidden">
        {/* Decorative Background */}
         <div className="absolute top-0 right-0 w-1/2 h-full bg-black/20 skew-x-12 translate-x-1/3 pointer-events-none" />

        <div className="container mx-auto max-w-4xl relative z-10">
            <div className="text-center mb-16">
                <h4 className="font-accent text-gold uppercase tracking-widest text-sm mb-2">Book Your Visit</h4>
                <h2 className="font-heading text-4xl md:text-5xl">Make an Appointment</h2>
                <div className="w-20 h-1 bg-gold mx-auto mt-6" />
            </div>

            {success ? (
                <div className="bg-gold/10 border border-gold p-8 text-center rounded-sm">
                    <h3 className="font-heading text-2xl mb-4 text-gold">Appointment Request Received!</h3>
                    <p className="text-gray-300 mb-6">We will confirm your appointment shortly via SMS/Email.</p>
                    <Button variant="outline" onClick={() => setSuccess(false)}>Book Another</Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <label className="block font-accent uppercase tracking-wide text-sm text-gray-400">Name</label>
                        <input type="text" required className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="space-y-4">
                        <label className="block font-accent uppercase tracking-wide text-sm text-gray-400">Phone</label>
                        <input type="tel" required className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="(555) 000-0000" />
                    </div>
                    
                    <div className="space-y-4">
                        <label className="block font-accent uppercase tracking-wide text-sm text-gray-400">Service</label>
                        <select className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors appearance-none">
                            <option>Classic Haircut</option>
                            <option>Beard Trim</option>
                            <option>Hot Towel Shave</option>
                            <option>The Royal Treatment</option>
                        </select>
                    </div>
                    
                    <div className="space-y-4">
                        <label className="block font-accent uppercase tracking-wide text-sm text-gray-400">Date & Time</label>
                        <div className="flex gap-4">
                           <input type="date" required className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors" />
                           <input type="time" required className="w-1/2 bg-black/50 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors" />
                        </div>
                    </div>

                    <div className="md:col-span-2 pt-6 text-center">
                        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full md:w-auto min-w-[200px]">
                            {isSubmitting ? "Booking..." : "Confirm Booking"}
                        </Button>
                    </div>
                </form>
            )}
        </div>
    </Section>
  );
}
