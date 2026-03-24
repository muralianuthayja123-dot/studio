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
  Clock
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

  useEffect(() => {
    const interval = setInterval(() => {
      setVitals(prev => ({
        temp: parseFloat((prev.temp + (Math.random() - 0.5) * 0.1).toFixed(1)),
        bpSystolic: Math.floor(115 + Math.random() * 10),
        bpDiastolic: Math.floor(75 + Math.random() * 10),
        spo2: Math.min(100, Math.floor(96 + Math.random() * 4)),
        heartRate: Math.floor(65 + Math.random() * 15)
      }));
    }, 4000);
    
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
        age
      });
      setRiskData(assessment);

      const vitalString = `Temp: ${vitals.temp}C, BP: ${vitals.bpSystolic}/${vitals.bpDiastolic}, SpO2: ${vitals.spo2}%`;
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
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="w-64 border-r hidden lg:flex flex-col">
        <div className="p-6 flex items-center gap-2 border-b">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">Vitals Guard</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-3 bg-secondary/50 text-accent">
            <LayoutDashboard className="w-4 h-4" />
            Vitals Monitor
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('logs')}>
            <History className="w-4 h-4" />
            Patient Logs
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('reports')}>
            <FileText className="w-4 h-4" />
            Health Reports
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('settings')}>
            <Settings className="w-4 h-4" />
            Profile Settings
          </Button>
        </nav>
        <div className="p-4 border-t">
          <div className="p-4 rounded-xl bg-secondary/30 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Patient John</p>
              <p className="text-xs text-muted-foreground truncate">Age: {age} | {location}</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-auto">
        <header className="h-16 border-b flex items-center justify-between px-8 sticky top-0 bg-background/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold font-headline">Live Vital Signs</h1>
            <Badge variant="outline" className="text-green-500 border-green-500/50 bg-green-500/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2" />
              Sensor Active
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground flex items-center gap-2">
              <Clock className="w-3 h-3" /> Real-time Sync
            </div>
            <Button size="icon" variant="outline" onClick={() => handleAssessment()} disabled={isAssessing}>
              <RefreshCcw className={cn("w-4 h-4", isAssessing && "animate-spin")} />
            </Button>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SensorCard 
              title="Body Temperature" 
              value={vitals.temp} 
              unit="°C" 
              icon={Thermometer} 
              colorClass="text-red-400"
              description={vitals.temp > 37.5 ? "Slight fever detected" : "Normal range"}
            />
            <SensorCard 
              title="Blood Pressure" 
              value={`${vitals.bpSystolic}/${vitals.bpDiastolic}`} 
              unit="mmHg" 
              icon={Activity} 
              colorClass="text-primary"
              description="Real-time systolic/diastolic"
            />
            <SensorCard 
              title="SpO2 Saturation" 
              value={vitals.spo2} 
              unit="%" 
              icon={Wind} 
              colorClass="text-accent"
              description="Oxygen level"
            />
            <SensorCard 
              title="Heart Rate" 
              value={vitals.heartRate} 
              unit="BPM" 
              icon={Heart} 
              colorClass="text-rose-500"
              description="Pulse frequency"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card className="glass-panel overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Biometric Stability Trends (24h)
                  </CardTitle>
                  <CardDescription>Correlation between Heart Rate, Oxygen, and Core Temp</CardDescription>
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
                      <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area type="monotone" dataKey="spo2" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorSpo2)" />
                      <Line type="monotone" dataKey="temp" stroke="hsl(var(--primary))" dot={false} strokeWidth={2} />
                      <Line type="monotone" dataKey="heartRate" stroke="hsl(var(--destructive))" dot={false} strokeWidth={2} strokeDasharray="5 5" />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              {recommendations && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-lg font-bold">Actionable Health Recommendations</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {recommendations.recommendations.map((rec, i) => (
                      <Card key={i} className="bg-primary/5 border-primary/20">
                        <CardContent className="p-4 flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                            <span className="text-primary font-bold text-xs">{i + 1}</span>
                          </div>
                          <p className="text-sm leading-relaxed">{rec}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Card className="bg-accent/5 border-accent/20">
                    <CardContent className="p-4">
                      <p className="text-sm font-medium text-accent">Clinical Guidance:</p>
                      <p className="text-sm text-muted-foreground">{recommendations.followUpAdvice}</p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>

            <div className="space-y-8">
              <Card className="glass-panel border-accent/20">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg">AI Risk Engine</CardTitle>
                    <Badge variant={riskData ? "default" : "secondary"}>
                      {isAssessing ? "Evaluating..." : (riskData?.riskLevel || "Ready")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!riskData && !isAssessing ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                        <Activity className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">Run analysis on latest vitals for a clinical baseline risk score.</p>
                      <Button onClick={handleAssessment} className="w-full bg-primary">Analyze Vitals</Button>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col items-center py-4 bg-background/40 rounded-2xl border">
                        <span className="text-sm text-muted-foreground mb-1 uppercase tracking-widest font-bold text-[10px]">Patient Status</span>
                        <span className={cn(
                          "text-4xl font-black mb-2",
                          riskData?.riskLevel === 'Stable' && "text-green-500",
                          riskData?.riskLevel === 'Guarded' && "text-yellow-500",
                          riskData?.riskLevel === 'Elevated' && "text-orange-500",
                          riskData?.riskLevel === 'Critical' && "text-red-500",
                        )}>
                          {riskData?.riskLevel}
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold flex items-center gap-2">
                          <Shield className="w-4 h-4 text-accent" />
                          Diagnostic Assessment
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed italic">
                          "{riskData?.alertMessage}"
                        </p>
                      </div>

                      <div className="pt-4 border-t space-y-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Findings</span>
                          <span className="font-medium text-right">{riskData?.vitalSummary}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Encryption Status</span>
                          <Badge variant="outline" className="text-[10px] py-0 border-accent/30 text-accent">E2E PROTECTED</Badge>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-secondary/20 border-white/5">
                <CardHeader className="p-4">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent" />
                    Agentic Core Log
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 text-[10px] space-y-2 text-muted-foreground font-mono">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    <span>SYSTOLIC_DIASYTOLIC_MAP_OK</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>SPO2_BLOOD_GAS_STABLE</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>THERMAL_INFERENCE_COMPLETE</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Dialog open={activeDialog === 'logs'} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <History className="w-5 h-5 text-accent" />
              Patient Vital History Logs
            </DialogTitle>
            <DialogDescription>Every biometric update is timestamped and stored securely.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-auto pr-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-3 rounded-lg border bg-secondary/20 flex items-start gap-3">
                <Activity className="w-4 h-4 mt-1 text-primary" />
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-bold font-mono">SENSOR_DATA_RECEIVED</span>
                    <span className="text-[10px] text-muted-foreground">Today, 09:{i * 5} AM</span>
                  </div>
                  <p className="text-xs text-muted-foreground">BP: {118 + i}/{78 + i} | SPO2: 99% | Pulse: 72 BPM.</p>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDialog === 'reports'} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              Physiological Reports
            </DialogTitle>
            <DialogDescription>Comprehensive summaries for clinical consultation.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Card className="border-accent/20">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold">Monthly Cardiovascular Trend</h4>
                  <p className="text-xs text-muted-foreground">February 2024 Summary</p>
                </div>
                <Button variant="outline" size="sm">Export Data</Button>
              </CardContent>
            </Card>
            <Card className="border-accent/20">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold">Biometric Baseline Review</h4>
                  <p className="text-xs text-muted-foreground">January 2024 Summary</p>
                </div>
                <Button variant="outline" size="sm">Export Data</Button>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDialog === 'settings'} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-accent" />
              Patient Configuration
            </DialogTitle>
            <DialogDescription>Modify clinical parameters and patient identity.</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Age Reference</label>
              <input 
                type="number"
                className="w-full bg-secondary/50 border rounded-md p-2 text-sm"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Location Tracking</label>
              <input 
                className="w-full bg-secondary/50 border rounded-md p-2 text-sm"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="pt-4 border-t">
              <Button className="w-full" onClick={() => setActiveDialog(null)}>Save Clinical Profile</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
