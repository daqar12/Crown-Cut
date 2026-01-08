import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        {/* Brand */}
        <div>
           <Link href="/" className="inline-block mb-6">
             <span className="font-heading text-3xl font-bold text-white tracking-wider">CROWN<span className="text-gold">CUT</span></span>
           </Link>
           <p className="text-gray-400 leading-relaxed mb-6 font-light">
             Premium grooming services for the modern gentleman. Experience the art of traditional barbering in a luxury setting.
           </p>
           <div className="flex gap-4">
             <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-gold hover:border-gold hover:text-black transition-all">
               <Instagram size={18} />
             </a>
             <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-gold hover:border-gold hover:text-black transition-all">
               <Facebook size={18} />
             </a>
             <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-gold hover:border-gold hover:text-black transition-all">
               <Twitter size={18} />
             </a>
           </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-accent text-xl uppercase tracking-wider text-white mb-6">Explore</h3>
          <ul className="space-y-4">
            {["Home", "About Us", "Services", "Gallery", "Book Now"].map((item) => (
              <li key={item}>
                <Link href="#" className="text-gray-400 hover:text-gold transition-colors text-sm uppercase tracking-wide">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact/Hours */}
        <div>
           <h3 className="font-accent text-xl uppercase tracking-wider text-white mb-6">Contact & Hours</h3>
           <ul className="space-y-4 text-gray-400 font-light">
             <li className="flex items-start gap-3">
               <MapPin className="text-gold mt-1 shrink-0" size={18} />
               <span>123 Luxury Lane, Downtown<br/>City, ST 12345</span>
             </li>
             <li className="flex items-center gap-3">
               <Phone className="text-gold shrink-0" size={18} />
               <span>(555) 123-4567</span>
             </li>
             <li className="flex items-center gap-3">
                <Mail className="text-gold shrink-0" size={18} />
                <span>hello@crowncut.com</span>
             </li>
           </ul>
           <div className="mt-8 pt-8 border-t border-white/10">
              <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                <Clock className="text-gold" size={16} /> Opening Hours
              </h4>
              <p className="text-gray-400 text-sm">Mon - Fri: 9am - 8pm</p>
              <p className="text-gray-400 text-sm">Sat: 10am - 6pm</p>
              <p className="text-gray-400 text-sm">Sun: Closed</p>
           </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6 md:px-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Crown Cut Barbershop. All rights reserved.</p>
      </div>
    </footer>
  );
}
