import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Contact() {
  return (
    <Section id="contact" className="bg-black text-white pb-0">
        <div className="container mx-auto px-6 mb-20">
             <div className="text-center mb-16">
                <h4 className="font-accent text-gold uppercase tracking-widest text-sm mb-2">Get In Touch</h4>
                <h2 className="font-heading text-4xl md:text-5xl">Contact Us</h2>
                <div className="w-20 h-1 bg-gold mx-auto mt-6" />
            </div>

            <div className="max-w-3xl mx-auto">
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input type="text" placeholder="Name" className="w-full bg-surface border border-white/10 p-4 text-white focus:border-gold outline-none" />
                        <input type="email" placeholder="Email" className="w-full bg-surface border border-white/10 p-4 text-white focus:border-gold outline-none" />
                    </div>
                    <textarea placeholder="Message" rows={4} className="w-full bg-surface border border-white/10 p-4 text-white focus:border-gold outline-none" />
                    <Button variant="outline" className="w-full">Send Message</Button>
                </form>
            </div>
        </div>

        {/* Map */}
        <div className="w-full h-[400px] grayscale invert filter contrast-125">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1645000000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
            ></iframe>
        </div>
    </Section>
  );
}
