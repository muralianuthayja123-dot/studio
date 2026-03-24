
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Activity, Heart, Zap, Cpu, Lock, Globe, Server, Thermometer, Mic, Brain } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight font-headline">Vitals Guard</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#monitoring" className="text-sm font-medium hover:text-accent transition-colors">Monitoring</a>
            <a href="#ai-doctor" className="text-sm font-medium hover:text-accent transition-colors">AI Diagnostics</a>
            <a href="#security" className="text-sm font-medium hover:text-accent transition-colors">Data Privacy</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="default" className="bg-primary hover:bg-primary/90">
                Launch Health Hub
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
                <Activity className="w-3 h-3" />
                <span>INTELLIGENT PATIENT MONITORING</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold font-headline leading-tight mb-6">
                Next-Gen <span className="text-accent">AI Models</span> for Proactive Health
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Vitals Guard integrates real-time sensors with <strong>Gemini 2.5 Flash</strong> to provide clinical insights. Monitor Temperature, Blood Pressure, and SpO2 with AI-driven precision.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/dashboard">
                  <Button size="lg" className="h-14 px-8 text-lg bg-primary">Open Patient Dashboard</Button>
                </Link>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg">View Technical Specs</Button>
              </div>
            </div>
          </div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-full opacity-20 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary rounded-full blur-[120px]" />
            <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent rounded-full blur-[100px]" />
          </div>
        </section>

        {/* AI Model Explanation Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-bold font-headline mb-4">Powered by Gemini 2.5</h2>
              <p className="text-muted-foreground">Our platform uses two specialized software models to ensure your health is monitored and communicated effectively.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="glass-panel border-primary/20">
                <CardContent className="pt-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                    <Brain className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Gemini 2.5 Flash Reasoning</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    This is the <strong>"Brain"</strong> of the app. It analyzes your live sensor data (Temperature, BP, SpO2) and instantly flags any clinical abnormalities based on global medical baselines. It performs the complex diagnosis logic in milliseconds.
                  </p>
                </CardContent>
              </Card>
              <Card className="glass-panel border-accent/20">
                <CardContent className="pt-8">
                  <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                    <Mic className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Gemini 2.5 Voice Synthesis</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    This is the <strong>"Voice"</strong> of the app. It takes technical clinical reports and converts them into natural-sounding speech. This ensures that even in critical moments, you receive clear, audible health updates.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="monitoring" className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold font-headline mb-6">Real-Time Physiological Context</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p className="text-lg">
                    Raw data is meaningless without context. Vitals Guard uses Gemini-powered flows to map sensor readings against clinical baselines, accounting for patient age and history.
                  </p>
                  <p className="text-lg">
                    Automatically detect early signs of hypertension, hypoxia, or fever through continuous biometric analysis.
                  </p>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-6">
                  <div className="p-4 rounded-xl border bg-card">
                    <span className="block text-3xl font-bold text-accent mb-1">99.8%</span>
                    <span className="text-sm text-muted-foreground">Data Sync Accuracy</span>
                  </div>
                  <div className="p-4 rounded-xl border bg-card">
                    <span className="block text-3xl font-bold text-accent mb-1">&lt;2s</span>
                    <span className="text-sm text-muted-foreground">AI Inference Latency</span>
                  </div>
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white/5">
                <Image 
                  src="https://picsum.photos/seed/health-ai/800/450" 
                  alt="AI Health Monitoring" 
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Tech Section */}
        <section id="ai-doctor" className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-bold font-headline mb-4">The Biometric Core</h2>
              <p className="text-muted-foreground">Merging IoT precision with the reasoning power of Generative AI.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-card border-white/5 hover:border-primary/50 transition-all">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-6">
                    <Thermometer className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Thermal Inference</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Continuous core temperature monitoring with AI-driven fever trend prediction and environmental correlation.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-white/5 hover:border-primary/50 transition-all">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-6">
                    <Activity className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Pressure Mapping</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Advanced systolic and diastolic analysis to identify early signs of cardiovascular stress or hypotensive events.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-white/5 hover:border-primary/50 transition-all">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-6">
                    <Zap className="w-6 h-6 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Hypoxia Defense</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Real-time SpO2 concentration monitoring with immediate alerting for oxygen saturation drops below clinical thresholds.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t bg-background">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <span className="font-bold text-lg">Vitals Guard</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Vitals Guard. Professional Health Intelligence System.
          </p>
          <div className="flex gap-4">
            <Button variant="ghost" size="sm">Medical Disclaimer</Button>
            <Button variant="ghost" size="sm">Privacy Policy</Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
