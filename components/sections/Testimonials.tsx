import { Section } from "@/components/ui/Section";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "James Anderson",
    role: "Regular Client",
    text: "The best barbershop in the city, hands down. The attention to detail is unmatched, and the atmosphere is pure luxury.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Business Executive",
    text: "Crown Cut understands what a modern gentleman needs. Efficient service, impeccable style, and a great place to relax.",
    rating: 5
  },
  {
    name: "David Smith",
    role: "First-time Visitor",
    text: "Walked in for a beard trim, stayed for the experience. The hot towel shave is a game changer. Definitely coming back.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-charcoal/30">
        <div className="text-center mb-16">
            <h4 className="font-accent text-gold uppercase tracking-widest text-sm mb-2">Word on the Street</h4>
            <h2 className="font-heading text-4xl md:text-5xl text-white">Client Reviews</h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
                <div key={i} className="bg-surface p-8 border border-white/5 rounded-sm relative">
                    <div className="flex gap-1 text-gold mb-4">
                        {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <p className="text-gray-300 italic mb-6 leading-relaxed">"{t.text}"</p>
                    <div>
                        <h5 className="font-heading text-lg text-white">{t.name}</h5>
                        <span className="text-xs font-accent text-gray-500 uppercase tracking-wider">{t.role}</span>
                    </div>
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <span className="text-6xl font-serif">"</span>
                    </div>
                </div>
            ))}
        </div>
    </Section>
  );
}
