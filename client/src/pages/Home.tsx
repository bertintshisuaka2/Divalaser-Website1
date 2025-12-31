import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Code, Users, Zap, BookOpen, TrendingUp } from "lucide-react";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGetStarted = () => {
    scrollToSection('contact');
  };

  const handleLearnMore = () => {
    scrollToSection('mission');
  };

  const handleScheduleConsultation = () => {
    window.location.href = 'mailto:contact@divalaser.com?subject=Schedule Consultation';
  };

  const handleViewCaseStudies = () => {
    scrollToSection('services');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Full-width Banner */}
      <div className="relative w-full h-64 md:h-80 overflow-hidden">
        <img 
          src="/training-class.jpg" 
          alt="Training class" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold italic text-white drop-shadow-2xl mb-4">
            DivaLaser
          </h1>
          <p className="text-2xl md:text-4xl lg:text-5xl font-semibold italic text-white/90 drop-shadow-xl">
            Software Solutions
          </p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="border-b bg-background sticky top-0 z-50 shadow-sm">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Code className="h-5 w-5 text-primary" />
            <span className="font-semibold text-sm">DivaLaser</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('services')} className="text-sm font-medium hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollToSection('mission')} className="text-sm font-medium hover:text-primary transition-colors">Mission</button>
            <button onClick={() => scrollToSection('expertise')} className="text-sm font-medium hover:text-primary transition-colors">Expertise</button>
            <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-primary transition-colors">Contact</button>
          </div>
          <Button size="sm" onClick={handleGetStarted}>Get Started</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background z-0"></div>
        <div className="container relative z-10 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                International Software Solutions
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Empowering Africa Through{" "}
                <span className="text-primary">Digital Transformation</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Based in the USA, DivaLaser Software Solutions bridges continents to deliver cutting-edge digitalization and training services across Africa. We transform businesses through technology and education.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="gap-2" onClick={handleGetStarted}>
                  <Zap className="h-4 w-4" />
                  Start Your Journey
                </Button>
                <Button size="lg" variant="outline" onClick={handleLearnMore}>
                  Learn More
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">African Partners</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Professionals Trained</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
              <img 
                src="/diverse-team-office.jpg" 
                alt="Diverse team of software engineers" 
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img 
                src="/africa-digital.png" 
                alt="Africa digital transformation" 
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <div className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                Our Mission
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Bridging Continents, Building Futures
              </h2>
              <p className="text-lg text-muted-foreground">
                DivaLaser Software Solutions operates at the intersection of American innovation and African potential. Our mission is to accelerate digital transformation across Africa by delivering world-class software solutions and comprehensive training programs.
              </p>
              <p className="text-lg text-muted-foreground">
                We believe that technology is the great equalizer, and through strategic partnerships and knowledge transfer, we empower African businesses and professionals to compete on the global stage.
              </p>
              <div className="flex flex-col gap-4 pt-4">
                <div className="flex items-start gap-3">
                  <Globe className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Global Reach, Local Impact</h3>
                    <p className="text-muted-foreground">Leveraging Silicon Valley expertise to solve African challenges</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">People-First Approach</h3>
                    <p className="text-muted-foreground">Investing in human capital through comprehensive training</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              What We Do
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Comprehensive Digital Solutions
            </h2>
            <p className="text-lg text-muted-foreground">
              From enterprise software development to hands-on training, we provide end-to-end solutions that drive real business outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => scrollToSection('contact')}>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Custom Software Development</CardTitle>
                <CardDescription>
                  Tailored solutions built with cutting-edge technologies to meet your unique business requirements
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => scrollToSection('contact')}>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Professional Training</CardTitle>
                <CardDescription>
                  Comprehensive training programs designed to upskill teams and build local tech capacity
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => scrollToSection('contact')}>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Digital Transformation</CardTitle>
                <CardDescription>
                  Strategic consulting to modernize operations, optimize workflows, and drive digital adoption
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => scrollToSection('contact')}>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Cloud Solutions</CardTitle>
                <CardDescription>
                  Scalable cloud infrastructure and migration services for modern, resilient applications
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => scrollToSection('contact')}>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Technical Consulting</CardTitle>
                <CardDescription>
                  Expert guidance on technology strategy, architecture, and best practices
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => scrollToSection('contact')}>
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Agile Development</CardTitle>
                <CardDescription>
                  Fast, iterative development processes that deliver value quickly and adapt to change
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                Our Expertise
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Silicon Valley Innovation Meets African Ambition
              </h2>
              <p className="text-lg text-muted-foreground">
                Our team combines deep technical expertise from leading tech hubs with intimate knowledge of African markets. We understand both the possibilities of modern technology and the practical realities of implementation across diverse contexts.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-semibold">Technologies</h3>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• React, Node.js, Python</li>
                    <li>• Cloud (AWS, Azure, GCP)</li>
                    <li>• Mobile (iOS, Android)</li>
                    <li>• AI/ML Integration</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">Industries</h3>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Financial Services</li>
                    <li>• Healthcare</li>
                    <li>• Education</li>
                    <li>• E-commerce</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/team-collaboration.jpg" 
                alt="Team collaboration" 
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-12 md:p-16 text-white">
            <div className="absolute inset-0 bg-[url('/africa-tech.jpg')] opacity-10 bg-cover bg-center"></div>
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Transform Your Business?
              </h2>
              <p className="text-lg text-white/90">
                Join hundreds of organizations across Africa that have partnered with DivaLaser to accelerate their digital journey. Let's build the future together.
              </p>
              <div className="flex flex-wrap gap-4 justify-center pt-4">
                <Button size="lg" variant="secondary" className="gap-2" onClick={handleScheduleConsultation}>
                  <Users className="h-4 w-4" />
                  Schedule Consultation
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" onClick={handleViewCaseStudies}>
                  View Case Studies
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="relative h-12 w-48 overflow-hidden rounded-lg cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <img 
                  src="/training-class.jpg" 
                  alt="Training class" 
                  className="absolute inset-0 w-full h-full object-cover brightness-50"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-bold text-xl italic text-white drop-shadow-lg">DivaLaser</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering Africa through digital transformation and professional training.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => scrollToSection('services')} className="hover:text-primary transition-colors">Software Development</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-primary transition-colors">Training Programs</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-primary transition-colors">Consulting</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-primary transition-colors">Cloud Solutions</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => scrollToSection('mission')} className="hover:text-primary transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('expertise')} className="hover:text-primary transition-colors">Our Team</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-primary transition-colors">Careers</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-primary transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a></li>
                <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">GitHub</a></li>
                <li><a href="mailto:contact@divalaser.com" className="hover:text-primary transition-colors">Email</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 DivaLaser Software Solutions. All rights reserved. Based in USA, Serving Africa.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

