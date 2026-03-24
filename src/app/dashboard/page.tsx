
"use client";

import { useState, useEffect, useRef } from 'react';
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
  CheckCircle2,
  Volume2,
  Loader2,
  AlertCircle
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
  ResponsiveContainer
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog,
  DialogContent,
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
import { generateAudioSummary } from '@/ai/flows/audio-health-summary-flow';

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
  
  const [history] = useState(generateMockHistory());
  const [isAssessing, setIsAssessing] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [riskData, setRiskData] = useState<PersonalizedRiskAssessmentOutput | null>(null);
  const [recommendations, setRecommendations] = useState<ActionableHealthRecommendationsOutput | null>(null);
  const [age, setAge] = useState(28);
  const [activeDialog, setActiveDialog] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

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

  const handlePlayVoiceSummary = async () => {
    if (!riskData) return;
    setIsPlayingAudio(true);
    try {
      const summaryText = `${riskData.vitalSummary}. Risk level is ${riskData.riskLevel}. ${riskData.alertMessage}`;
      const { audioUri } = await generateAudioSummary({ summary: summaryText });
      
      if (audioRef.current) {
        audioRef.current.src = audioUri;
        audioRef.current.play();
      }
    } catch (error) {
      console.error("Failed to generate audio summary", error);
    } finally {
      setIsPlayingAudio(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <audio ref={audioRef} className="hidden" />
      <aside className="w-64 border-r hidden lg:flex flex-col bg-card/30 backdrop-blur-sm">
        <div className="p-6 flex items-center gap-2 border-b">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg">Guardian Sense</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-3 bg-primary/10 text-primary">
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
          <div className="p-4 rounded-xl bg-secondary/30 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">JD</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Patient #1042</p>
              <p className="text-xs text-muted-foreground">Age: {age}</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-auto">
        <header className="h-16 border-b flex items-center justify-between px-8 sticky top-0 bg-background/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">Clinical Vital Stream</h1>
            <Badge variant="outline" className="text-green-500 border-green-500/50 bg-green-500/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2" />
              Real-time Linked
            </Badge>
          </div>
          <div className="flex gap-2">
            {riskData && (
              <Button size="icon" variant="outline" onClick={handlePlayVoiceSummary} disabled={isPlayingAudio}>
                {isPlayingAudio ? <Loader2 className="w-4 h-4 animate-spin" /> : <Volume2 className="w-4 h-4" />}
              </Button>
            )}
            <Button size="icon" variant="outline" onClick={() => handleAssessment()} disabled={isAssessing}>
              <RefreshCcw className={cn("w-4 h-4", isAssessing && "animate-spin")} />
            </Button>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SensorCard title="Body Temperature" value={vitals.temp} unit="°C" icon={Thermometer} colorClass="text-red-400" />
            <SensorCard title="Blood Pressure" value={`${vitals.bpSystolic}/${vitals.bpDiastolic}`} unit="mmHg" icon={Activity} colorClass="text-primary" />
            <SensorCard title="SpO2 Concentration" value={vitals.spo2} unit="%" icon={Wind} colorClass="text-accent" />
            <SensorCard title="Heart Rate" value={vitals.heartRate} unit="BPM" icon={Heart} colorClass="text-rose-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card className="glass-panel overflow-hidden">
                <CardHeader>
                  <CardTitle>Physiological Stability (24h)</CardTitle>
                </CardHeader>
                <CardContent className="h-[350px]">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="time" hide />
                        <YAxis hide />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Area type="monotone" dataKey="spo2" stroke="hsl(var(--accent))" fill="hsl(var(--accent))" fillOpacity={0.1} />
                        <Line type="monotone" dataKey="temp" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {recommendations && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2"><CheckCircle2 className="text-green-500" /> AI Recommendations</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {recommendations.recommendations.map((rec, i) => (
                      <Card key={i} className="bg-primary/5 border-primary/20 p-4">
                        <p className="text-sm">{rec}</p>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <Card className="glass-panel border-accent/20">
                <CardHeader>
                  <CardTitle className="text-lg">AI Clinical Diagnostics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!riskData ? (
                    <Button onClick={handleAssessment} className="w-full">Assess Vitals</Button>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center py-4 bg-background/50 rounded-lg border border-border">
                          <p className="text-[10px] uppercase text-muted-foreground mb-1">Risk Level</p>
                          <p className={cn(
                            "text-xl font-bold",
                            riskData.riskLevel === 'Stable' && "text-green-500",
                            riskData.riskLevel === 'Guarded' && "text-yellow-500",
                            riskData.riskLevel === 'Elevated' && "text-orange-500",
                            riskData.riskLevel === 'Critical' && "text-red-500"
                          )}>{riskData.riskLevel}</p>
                        </div>
                        <div className="text-center py-4 bg-background/50 rounded-lg border border-border">
                          <p className="text-[10px] uppercase text-muted-foreground mb-1">Heart Status</p>
                          <p className={cn(
                            "text-xl font-bold",
                            riskData.heartStatus === 'Healthy' && "text-green-500",
                            riskData.heartStatus === 'Monitoring Required' && "text-yellow-500",
                            riskData.heartStatus === 'Critical Intervention' && "text-red-500"
                          )}>{riskData.heartStatus}</p>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg flex gap-3">
                        <AlertCircle className="w-5 h-5 text-accent shrink-0" />
                        <p className="text-sm text-accent-foreground font-medium italic">"{riskData.alertMessage}"</p>
                      </div>

                      <div className="pt-2">
                        <p className="text-xs text-muted-foreground mb-2">Clinical Reasoning:</p>
                        <p className="text-sm leading-relaxed text-muted-foreground">{riskData.clinicalReasoning}</p>
                      </div>

                      <Button variant="outline" className="w-full gap-2 mt-4" onClick={handlePlayVoiceSummary} disabled={isPlayingAudio}>
                        {isPlayingAudio ? <Loader2 className="w-4 h-4 animate-spin" /> : <Volume2 className="w-4 h-4" />}
                        Listen to Analysis
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      <Dialog open={activeDialog === 'logs'} onOpenChange={() => setActiveDialog(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Patient Vital History</DialogTitle></DialogHeader>
          <div className="space-y-2 max-h-[400px] overflow-auto">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="p-3 border rounded-lg flex justify-between">
                <span className="text-xs font-mono">NODE_772_ACK_{i}</span>
                <span className="text-xs text-muted-foreground">{i * 10}m ago</span>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDialog === 'reports'} onOpenChange={() => setActiveDialog(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Clinical Reports</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">Select data to export to medical systems.</p>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <Button variant="outline">PDF Export</Button>
            <Button variant="outline">HL7 Export</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeDialog === 'settings'} onOpenChange={() => setActiveDialog(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Configuration</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold">Patient Age: {age}</label>
              <input type="range" className="w-full" value={age} min={1} max={100} onChange={(e) => setAge(parseInt(e.target.value))} />
            </div>
            <Button className="w-full" onClick={() => setActiveDialog(null)}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
