import React, { useState } from 'react';
import { 
  Laptop, 
  Settings, 
  Network, 
  Phone, 
  Mail, 
  MapPin, 
  ExternalLink, 
  CheckCircle2, 
  Menu, 
  X,
  ArrowRight,
  Globe,
  HardDrive,
  Wifi
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Toaster, toast } from 'sonner';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
            <Settings className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">Lamek Tech <span className="text-primary">Solution</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Button size="sm">Get Started</Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-background"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button className="w-full">Get Started</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
                Your Technology Partner in Luderitz
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                Empowering Your Business with <span className="text-primary">Expert Tech Solutions</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                From stunning website design to robust network support and seamless software installations. Lamek Tech Solution is here to keep you ahead in the digital world.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button size="lg" className="px-8" asChild>
                  <a href="#services">Explore Services</a>
                </Button>
                <Button variant="outline" size="lg" className="px-8" asChild>
                  <a href="#contact">Contact Us</a>
                </Button>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/10597c9f-d4b5-456f-8955-d2bf91e4167b/hero-bg-9bef6a16-1779906563266.webp" 
                alt="Technology Solutions" 
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </motion.div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Website Design",
      description: "Create a stunning online presence with our modern, responsive, and user-friendly website designs tailored to your brand.",
      icon: Globe,
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/10597c9f-d4b5-456f-8955-d2bf91e4167b/website-design-1d4ab393-1779906563625.webp",
      features: ["Custom UI/UX Design", "Mobile Optimization", "SEO Friendly", "Fast Loading"]
    },
    {
      title: "Software Installation",
      description: "Hassle-free computer software installation and configuration. We handle OS, office suites, security software, and more.",
      icon: HardDrive,
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/10597c9f-d4b5-456f-8955-d2bf91e4167b/software-installation-76894ef6-1779906564043.webp",
      features: ["OS Installation", "Antivirus Setup", "Driver Updates", "Data Migration"]
    },
    {
      title: "Network Support",
      description: "Reliable network setup and troubleshooting. We ensure your connectivity is fast, secure, and always available.",
      icon: Wifi,
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/10597c9f-d4b5-456f-8955-d2bf91e4167b/network-support-34ad6a85-1779906564861.webp",
      features: ["WiFi Setup", "Router Configuration", "Network Security", "Troubleshooting"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Professional Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technology solutions designed to meet the unique needs of individuals and businesses in Luderitz.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow border-none shadow-sm bg-card">
                <div className="h-48 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                </div>
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 order-2 md:order-1">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1573161158365-59b832b0d3f1?q=80&w=2069&auto=format&fit=crop" 
                alt="Our Workspace" 
                className="rounded-2xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-2xl shadow-lg hidden lg:block">
                <p className="text-primary-foreground font-bold text-2xl">Expert</p>
                <p className="text-primary-foreground/80 text-sm">Tech Services</p>
              </div>
            </div>
          </div>
          <div className="flex-1 order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Lamek Tech Solution</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Founded by Mr. Lamek, we are a dedicated technology firm based in the beautiful coastal town of <strong>Luderitz</strong>. Our mission is to provide reliable, efficient, and affordable technical services to our local community.
            </p>
            <p className="text-muted-foreground mb-8">
              We understand the critical role technology plays in today's world. Whether you need a professional website to grow your business, network stability for your office, or simply need your software running smoothly, we bring expertise and commitment to every project.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-primary">100%</span>
                <span className="text-sm text-muted-foreground font-medium">Customer Satisfaction</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-primary">24/7</span>
                <span className="text-sm text-muted-foreground font-medium">Technical Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! Mr. Lamek will get back to you soon.");
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-muted-foreground mb-10 text-lg">
              Have a project in mind or need technical assistance? Don't hesitate to reach out. We're here to help!
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Call Us</h4>
                  <p className="text-muted-foreground">Mr. Lamek</p>
                  <a href="tel:0816613756" className="text-primary font-medium hover:underline">0816613756</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Email Us</h4>
                  <a href="mailto:jasonlameksimon@gmail.com" className="text-primary font-medium hover:underline">jasonlameksimon@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Our Location</h4>
                  <p className="text-muted-foreground">Luderitz, Namibia</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="p-2 sm:p-6 border-none shadow-xl bg-card">
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>Fill out the form below and we'll contact you shortly.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your Name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Your Email" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="What can we help with?" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Describe your project or issue..." className="min-h-[120px]" required />
                </div>
                <Button type="submit" className="w-full h-12 text-lg">Send Message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background border-t py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground">
              <Settings className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">Lamek Tech Solution</span>
          </div>
          <div className="flex gap-6">
            <a href="#home" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</a>
            <a href="#services" className="text-sm text-muted-foreground hover:text-primary transition-colors">Services</a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} Lamek Tech Solution. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <span className="text-destructive">❤</span> in Luderitz
          </p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;