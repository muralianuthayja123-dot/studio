
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Radio, Activity, Zap, Cpu, Lock, Globe, Server } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight font-headline">Guardian Sense</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#problem" className="text-sm font-medium hover:text-accent transition-colors">Problem</a>
            <a href="#novelties" className="text-sm font-medium hover:text-accent transition-colors">Novelties</a>
            <a href="#architecture" className="text-sm font-medium hover:text-accent transition-colors">Architecture</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="default" className="bg-primary hover:bg-primary/90">
                Launch Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent text-xs font-bold mb-6">
                <Zap className="w-3 h-3" />
                <span>HACKATHON EDITION 2024</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold font-headline leading-tight mb-6">
                Protecting Health Through <span className="text-accent">Environmental Intelligence</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Guardian Sense bridges the gap between IoT environmental monitoring and personalized AI risk assessment. A scalable, privacy-first solution for the agentic era.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/dashboard">
                  <Button size="lg" className="h-14 px-8 text-lg bg-primary">Get Started</Button>
                </Link>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg">Watch Prototype</Button>
              </div>
            </div>
          </div>
          {/* Abstract visual background */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-full opacity-20 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary rounded-full blur-[120px]" />
            <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent rounded-full blur-[100px]" />
          </div>
        </section>

        {/* Problem Statement Section */}
        <section id="problem" className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold font-headline mb-6">The Challenge</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p className="text-lg">
                    Current environmental monitoring is fragmented. Users lack personalized risk context—knowing the UV index is 8 is meaningless without knowing your skin's specific threshold.
                  </p>
                  <p className="text-lg">
                    Guardian Sense maps understood problem statements with basic domains like healthcare and IoT, providing sub-categories for UV exposure, heat-stress, and air quality sensitivity.
                  </p>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-6">
                  <div className="p-4 rounded-xl border bg-card">
                    <span className="block text-3xl font-bold text-accent mb-1">$45B+</span>
                    <span className="text-sm text-muted-foreground">Global Health IoT Market</span>
                  </div>
                  <div className="p-4 rounded-xl border bg-card">
                    <span className="block text-3xl font-bold text-accent mb-1">2M+</span>
                    <span className="text-sm text-muted-foreground">UV-Related Health Issues/Year</span>
                  </div>
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/guardian-health/800/450" 
                  alt="Health Dashboard" 
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Novelties Section */}
        <section id="novelties" className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-bold font-headline mb-4">Our Novelties</h2>
              <p className="text-muted-foreground">Innovative solutions mapping agentic AI with physical world constraints.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-card border-white/5 hover:border-primary/50 transition-all">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-6">
                    <Cpu className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">AI Agentic Correlation</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Personalized risk assessment using Fitzpatrick skin type correlation with real-time UV sensor data via Gemini-powered flows.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-white/5 hover:border-primary/50 transition-all">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-6">
                    <Lock className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Privacy Prototype</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Blockchain-inspired decentralized identity for sensitive user data protection, ensuring health records remain private yet verifiable.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-white/5 hover:border-primary/50 transition-all">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-6">
                    <Radio className="w-6 h-6 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">IoT Integration</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Live streaming from ESP32 sensors over MQTT/WebSockets for sub-second latency in environmental warning delivery.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Architecture Section */}
        <section id="architecture" className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold font-headline mb-12 text-center">System Architecture</h2>
            <div className="grid lg:grid-cols-4 gap-6">
              {[
                { icon: Globe, title: "Edge Layer", desc: "ESP32, UV Sensors, DHT11" },
                { icon: Server, title: "Cloud Engine", desc: "AWS/GCP, Docker, Jenkins" },
                { icon: Activity, title: "AI Layer", desc: "Genkit, Gemini 1.5 Flash" },
                { icon: Shield, title: "UI/UX Layer", desc: "Next.js 15, Shadcn, Tailwind" }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-6 bg-card rounded-2xl border">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-bold mb-2">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t bg-background">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-bold text-lg">Guardian Sense</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Guardian Sense. Built for the International Hackathon Challenge.
          </p>
          <div className="flex gap-4">
            <Button variant="ghost" size="sm">Documentation</Button>
            <Button variant="ghost" size="sm">Source Code</Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
