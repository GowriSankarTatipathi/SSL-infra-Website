import { Seo } from "@/components/Seo";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", requirement: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      toast({ title: "Mock Message Sent!", description: "Add VITE_WEB3FORMS_ACCESS_KEY to .env to enable real emails." });
      setForm({ name: "", email: "", requirement: "", message: "" });
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          requirement: form.requirement,
          message: form.message,
        }),
      });
      const data = await res.json();

      if (data.success) {
        toast({ title: "Message Sent!", description: "We'll get back to you shortly." });
        setForm({ name: "", email: "", requirement: "", message: "" });
      } else {
        toast({ variant: "destructive", title: "Error", description: data.message });
      }
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Something went wrong. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Seo title="Contact Us" description="Get a quote for your project requirement. Earthwork, Road formation, and Civil Projects." />
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-gradient">
        <div className="container mx-auto px-4 pt-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-heading font-bold tracking-[0.3em] uppercase text-copper mb-3 block">Get In Touch</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground">Contact Us</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div>
              <SectionHeading label="Reach Out" title="Let's Discuss Your Project" className="text-left" />
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-md bg-copper/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-copper" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-foreground mb-1">Email</h4>
                    <a href="mailto:sslinfraa999@gmail.com" className="text-muted-foreground hover:text-copper transition-colors">sslinfraa999@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-md bg-copper/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-copper" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-foreground mb-1">Office</h4>
                    <p className="text-muted-foreground">Secunderabad<br />Hyderabad - 500003</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <a href="mailto:sslinfraa999@gmail.com">
                  <Button variant="copper" className="gap-2"><Mail className="w-4 h-4" /> Email Us</Button>
                </a>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-lg overflow-hidden border border-border h-[250px]">
                <iframe
                  src="https://www.google.com/maps?q=Secunderabad,Hyderabad,500003&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="SSL INFRAA Location"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Get a Quote</h3>
                <p className="text-sm text-muted-foreground mb-6">Fill in the details and we'll respond within 24 hours.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-heading font-semibold text-foreground mb-1 block">Name *</label>
                    <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="text-sm font-heading font-semibold text-foreground mb-1 block">Email *</label>
                    <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="Email address" />
                  </div>
                  <div>
                    <label className="text-sm font-heading font-semibold text-foreground mb-1 block">Project Requirement</label>
                    <Input value={form.requirement} onChange={(e) => setForm({ ...form, requirement: e.target.value })} placeholder="e.g., Earthwork, Road formation" />
                  </div>
                  <div>
                    <label className="text-sm font-heading font-semibold text-foreground mb-1 block">Message</label>
                    <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your project..." rows={4} />
                  </div>
                  <Button type="submit" variant="copper" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                    <Send className="w-4 h-4" /> {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
