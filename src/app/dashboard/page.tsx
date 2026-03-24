"use client";

import { useState, useEffect } from 'react';
import { 
  Shield, 
  Heart, 
  Thermometer, 
  Wind, 
  Activity, 
  RefreshCcw,
  LayoutDashboard,
  Settings,
  History,
  FileText,
  Zap,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { SensorCard } from '@/components/dashboard/SensorCard';
import { Button } from '@/components/ui/button';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig
} from '@/components/ui/chart';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  AreaChart,
  Area,
  Line,
  LineChart,
  ResponsiveContainer
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from '@/lib/utils';
import { 
  personalizeRiskAssessment, 
  PersonalizedRiskAssessmentOutput 
} from '@/ai/flows/personalized-risk-assessment-flow';
import { 
  actionableHealthRecommendations, 
  ActionableHealthRecommendationsOutput 
} from '@/ai/flows/actionable-health-recommendations-flow';

const generateMockHistory = () => {
  return Array.from({ length: 12 }).map((_, i) => ({
    time: `${i * 2}:00`,
    spo2: 95 + Math.random() * 4,
    temp: 36.4 + Math.random() * 0.8,
    heartRate: 65 + Math.random() * 15,
  }));
};

const chartConfig = {
  spo2: {
    label: "SpO2 (%)",
    color: "hsl(var(--accent))",
  },
  temp: {
    label: "Temp (°C)",
    color: "hsl(var(--primary))",
  },
  heartRate: {
    label: "Heart Rate (BPM)",
    color: "hsl(var(--destructive))",
  },
} satisfies ChartConfig;

export default function Dashboard() {
  const [vitals, setVitals] = useState({
    temp: 36.6,
    bpSystolic: 120,
    bpDiastolic: 80,
    spo2: 98,
    heartRate: 72
  });
  
  const [history, setHistory] = useState(generateMockHistory());
  const [isAssessing, setIsAssessing] = useState(false);
  const [riskData, setRiskData] = useState<PersonalizedRiskAssessmentOutput | null>(null);
  const [recommendations, setRecommendations] = useState<ActionableHealthRecommendationsOutput | null>(null);
  const [age, setAge] = useState(28);
  const [location, setLocation] = useState("Home Clinic");
  const [activeDialog, setActiveDialog] = useState<string | null>(null);

  // Simulate real-time sensor data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setVitals(prev => ({
        temp: parseFloat((prev.temp + (Math.random() - 0.5) * 0.05).toFixed(1)),
        bpSystolic: Math.floor(115 + Math.random() * 10),
        bpDiastolic: Math.floor(75 + Math.random() * 10),
        spo2: Math.min(100, Math.floor(97 + Math.random() * 3)),
        heartRate: Math.floor(68 + Math.random() * 12)
      }));
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const handleAssessment = async () => {
    setIsAssessing(true);
    try {
      const assessment = await personalizeRiskAssessment({
        bodyTemperature: vitals.temp,
        systolicBP: vitals.bpSystolic,
        diastolicBP: vitals.bpDiastolic,
        spo2: vitals.spo2,
        heartRate: vitals.heartRate,
        age
      });
      setRiskData(assessment);

      const vitalString = `Temp: ${vitals.temp}C, BP: ${vitals.bpSystolic}/${vitals.bpDiastolic}, SpO2: ${vitals.spo2}%, HR: ${vitals.heartRate}bpm`;
      const recs = await actionableHealthRecommendations({
        riskAssessmentSummary: assessment.vitalSummary,
        vitalDetails: vitalString
      });
      setRecommendations(recs);
    } catch (error) {
      console.error("Health assessment failed", error);
    } finally {
      setIsAssessing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Sidebar */}
      <aside className="w-64 border-r hidden lg:flex flex-col bg-card/30 backdrop-blur-sm">
        <div className="p-6 flex items-center gap-2 border-b">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">Guardian Sense</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-3 bg-primary/10 text-primary hover:bg-primary/20">
            <LayoutDashboard className="w-4 h-4" />
            Live Monitor
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('logs')}>
            <History className="w-4 h-4" />
            Sensor Logs
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('reports')}>
            <FileText className="w-4 h-4" />
            Clinical Reports
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('settings')}>
            <Settings className="w-4 h-4" />
            Calibration
          </Button>
        </nav>
        <div className="p-4 border-t">
          <div className="p-4 rounded-xl bg-secondary/30 flex items-center gap-3 border border-white/5">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Patient #1042</p>
              <p className="text-xs text-muted-foreground truncate">Age: {age} | {location}</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-auto">
        <header className="h-16 border-b flex items-center justify-between px-8 sticky top-0 bg-background/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold font-headline">Clinical Vital Stream</h1>
            <Badge variant="outline" className="text-green-500 border-green-500/50 bg-green-500/10 py-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2" />
              Real-time Linked
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-[10px] font-mono text-muted-foreground flex items-center gap-2 bg-secondary/50 px-3 py-1 rounded-full border border-white/5">
              <Clock className="w-3 h-3" /> LATENCY: 24ms
            </div>
            <Button size="icon" variant="outline" onClick={() => handleAssessment()} disabled={isAssessing} className="rounded-full">
              <RefreshCcw className={cn("w-4 h-4", isAssessing && "animate-spin")} />
            </Button>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Sensor Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SensorCard 
              title="Body Temperature" 
              value={vitals.temp} 
              unit="°C" 
              icon={Thermometer} 
              colorClass="text-red-400"
              description={vitals.temp > 37.5 ? "Fever threshold reached" : "Homeostasis stable"}
            />
            <SensorCard 
              title="Blood Pressure" 
              value={`${vitals.bpSystolic}/${vitals.bpDiastolic}`} 
              unit="mmHg" 
              icon={Activity} 
              colorClass="text-primary"
              description="Continuous cuff-less monitoring"
            />
            <SensorCard 
              title="SpO2 Concentration" 
              value={vitals.spo2} 
              unit="%" 
              icon={Wind} 
              colorClass="text-accent"
              description="Oxygen saturation index"
            />
            <SensorCard 
              title="Heart Rate" 
              value={vitals.heartRate} 
              unit="BPM" 
              icon={Heart} 
              colorClass="text-rose-500"
              description="Beat-to-beat frequency"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Trends Chart */}
              <Card className="glass-panel overflow-hidden border-white/5">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-primary" />
                      Physiological Stability (24h)
                    </CardTitle>
                    <CardDescription>Correlation of SpO2, Core Temp, and HR</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-[10px]">PRECISE MODE</Badge>
                  </div>
                </CardHeader>
                <CardContent className="h-[350px]">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <AreaChart data={history} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorSpo2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area type="monotone" dataKey="spo2" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorSpo2)" />
                      <Line type="monotone" dataKey="temp" stroke="hsl(var(--primary))" dot={false} strokeWidth={2} />
                      <Line type="monotone" dataKey="heartRate" stroke="hsl(var(--destructive))" dot={false} strokeWidth={2} strokeDasharray="3 3" />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Recommendations Section */}
              {recommendations && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <h3 className="text-lg font-bold">Actionable Health Guidance</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {recommendations.recommendations.map((rec, i) => (
                      <Card key={i} className="bg-primary/5 border-primary/20 shadow-sm">
                        <CardContent className="p-4 flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                            <span className="text-primary font-bold text-xs">{i + 1}</span>
                          </div>
                          <p className="text-sm leading-relaxed text-foreground/90">{rec}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Card className="bg-accent/5 border-accent/20">
                    <CardContent className="p-4 flex gap-3 items-start">
                      <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-accent">Clinical Threshold Warning:</p>
                        <p className="text-sm text-muted-foreground italic">{recommendations.followUpAdvice}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>

            <div className="space-y-8">
              {/* AI Risk Engine */}
              <Card className="glass-panel border-accent/20 shadow-2xl">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg">AI Risk Diagnostics</CardTitle>
                    <Badge variant={riskData ? "default" : "secondary"} className={cn(
                      riskData?.riskLevel === 'Critical' && "bg-destructive animate-pulse",
                      riskData?.riskLevel === 'Stable' && "bg-green-600"
                    )}>
                      {isAssessing ? "Calculating..." : (riskData?.riskLevel || "Idle")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!riskData && !isAssessing ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-6 border border-white/5">
                        <Zap className="w-10 h-10 text-muted-foreground/50" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-6">Run AI assessment to evaluate physiological risk levels across all sensor vectors.</p>
                      <Button onClick={handleAssessment} className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">Assess Vitals</Button>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col items-center py-6 bg-background/60 rounded-2xl border border-white/5 shadow-inner">
                        <span className="text-[10px] text-muted-foreground mb-1 uppercase tracking-[0.2em] font-black">Clinical Baseline</span>
                        <span className={cn(
                          "text-5xl font-black mb-2 tracking-tighter",
                          riskData?.riskLevel === 'Stable' && "text-green-500",
                          riskData?.riskLevel === 'Guarded' && "text-yellow-500",
                          riskData?.riskLevel === 'Elevated' && "text-orange-500",
                          riskData?.riskLevel === 'Critical' && "text-red-500",
                        )}>
                          {riskData?.riskLevel}
                        </span>
                        <Badge variant="outline" className="text-[9px] border-white/10 opacity-70">CONFIDENCE: 98.4%</Badge>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs font-bold flex items-center gap-2 mb-2 text-muted-foreground uppercase tracking-wider">
                            <Info className="w-3 h-3 text-accent" />
                            Primary Insight
                          </h4>
                          <p className="text-sm text-foreground leading-relaxed font-medium">
                            {riskData?.alertMessage}
                          </p>
                        </div>
                        
                        <div className="p-3 rounded-lg bg-secondary/20 border border-white/5">
                          <h4 className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Clinical Reasoning</h4>
                          <p className="text-[11px] leading-relaxed text-muted-foreground italic">
                            {riskData?.clinicalReasoning}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/5 space-y-3">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-muted-foreground">Findings Summary</span>
                          <span className="font-medium text-right max-w-[150px]">{riskData?.vitalSummary}</span>
                        </div>
                        <div className="flex justify-between text-[11px] items-center">
                          <span className="text-muted-foreground">Encryption Mode</span>
                          <Badge variant="outline" className="text-[8px] py-0 border-accent/30 text-accent font-mono">HIPAA_V3_AES256</Badge>
                        </div>
                      </div>
                      <Button onClick={handleAssessment} variant="ghost" size="sm" className="w-full text-xs text-muted-foreground hover:text-primary">
                        <RefreshCcw className="w-3 h-3 mr-2" /> Re-sync & Analyze
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* System Health */}
              <Card className="bg-secondary/10 border-white/5 overflow-hidden">
                <CardHeader className="p-4 bg-secondary/20 border-b border-white/5">
                  <CardTitle className="text-xs flex items-center gap-2 uppercase tracking-widest text-muted-foreground">
                    <Shield className="w-3 h-3 text-accent" />
                    Sensor Node Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-muted-foreground">THERMAL_ARRAY</span>
                    <Badge variant="outline" className="text-[8px] border-green-500/50 text-green-500">OPTIMAL</Badge>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-muted-foreground">OPTICAL_O2_PROBE</span>
                    <Badge variant="outline" className="text-[8px] border-green-500/50 text-green-500">CALIBRATED</Badge>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-muted-foreground">SYSTOLIC_INFERENCE</span>
                    <Badge variant="outline" className="text-[8px] border-amber-500/50 text-amber-500">HIGH_TRAFFIC</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      <Dialog open={activeDialog === 'logs'} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-2xl bg-card border-white/10">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <History className="w-5 h-5 text-accent" />
              Patient Vital History
            </DialogTitle>
            <DialogDescription>Full audit trail of biometric readings from the last 24 hours.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-auto pr-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="p-4 rounded-xl border border-white/5 bg-secondary/20 flex items-start gap-4 hover:bg-secondary/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold font-mono text-accent">NODE_STREAM_{i * 102}</span>
                    <span className="text-[10px] text-muted-foreground bg-white/5 px-2 py-0.5 rounded uppercase">{i * 10} minutes ago</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    BP: <span className="text-foreground">{118 + i}/{78 + i}</span> | 
                    SpO2: <span className="text-foreground">99%</span> | 
                    Temp: <span className="text-foreground">36.{i + 5}°C</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDialog === 'reports'} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-2xl bg-card border-white/10">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              <FileText className="w-6 h-6 text-accent" />
              Clinical Data Exports
            </DialogTitle>
            <DialogDescription>Generate structured reports for physicians and medical record systems.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <Card className="bg-secondary/20 border-white/5 hover:border-primary/40 transition-all cursor-pointer">
              <CardContent className="p-6 text-center">
                <Activity className="w-10 h-10 text-primary mx-auto mb-4 opacity-50" />
                <h4 className="font-bold mb-1">Biometric Trend PDF</h4>
                <p className="text-[10px] text-muted-foreground mb-4 italic">Complete 7-day vitals overview</p>
                <Button variant="outline" size="sm" className="w-full">Download</Button>
              </CardContent>
            </Card>
            <Card className="bg-secondary/20 border-white/5 hover:border-accent/40 transition-all cursor-pointer">
              <CardContent className="p-6 text-center">
                <Shield className="w-10 h-10 text-accent mx-auto mb-4 opacity-50" />
                <h4 className="font-bold mb-1">Risk Assessment Log</h4>
                <p className="text-[10px] text-muted-foreground mb-4 italic">Full history of AI diagnostics</p>
                <Button variant="outline" size="sm" className="w-full">Export CSV</Button>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDialog === 'settings'} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-md bg-card border-white/10">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-accent" />
              Sensor Configuration
            </DialogTitle>
            <DialogDescription>Calibrate hardware endpoints and medical thresholds.</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Patient Age Reference</label>
              <div className="flex items-center gap-4">
                <input 
                  type="range"
                  min="1"
                  max="100"
                  className="flex-1 accent-primary"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value))}
                />
                <span className="w-12 text-center font-bold bg-secondary/50 rounded p-1">{age}</span>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Inference Hub Location</label>
              <input 
                className="w-full bg-secondary/50 border border-white/10 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary outline-none"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <p className="text-[10px] text-amber-500 font-medium">Warning: Modifying calibration data may impact AI diagnostic precision scores.</p>
            </div>
            <div className="pt-4">
              <Button className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20" onClick={() => setActiveDialog(null)}>Deploy Configuration</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
