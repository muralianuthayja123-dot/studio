"use client";

import { useState, useEffect } from 'react';
import { 
  Shield, 
  Sun, 
  Thermometer, 
  Droplets, 
  Wind, 
  AlertTriangle,
  RefreshCcw,
  LayoutDashboard,
  Settings,
  History,
  FileText,
  Zap,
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
  Line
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

// Mock data for sensor history
const generateMockHistory = () => {
  return Array.from({ length: 24 }).map((_, i) => ({
    time: `${i}:00`,
    uv: parseFloat(Math.max(0, Math.sin((i - 6) * Math.PI / 12) * 10).toFixed(1)),
    temp: parseFloat((20 + Math.random() * 10).toFixed(1)),
  }));
};

const chartConfig = {
  uv: {
    label: "UV Index",
    color: "hsl(var(--accent))",
  },
  temp: {
    label: "Temperature",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function Dashboard() {
  const [data, setData] = useState({
    uv: 0,
    temp: 0,
    humidity: 0,
    aqi: 0
  });
  
  const [history, setHistory] = useState(generateMockHistory());
  const [isAssessing, setIsAssessing] = useState(false);
  const [riskData, setRiskData] = useState<PersonalizedRiskAssessmentOutput | null>(null);
  const [recommendations, setRecommendations] = useState<ActionableHealthRecommendationsOutput | null>(null);
  const [skinType, setSkinType] = useState("Type II");
  const [location, setLocation] = useState("San Francisco, CA");
  
  // Dialog states for "new window" feel
  const [activeDialog, setActiveDialog] = useState<string | null>(null);

  // Simulate real-time sensor stream
  useEffect(() => {
    const interval = setInterval(() => {
      setData({
        uv: parseFloat((Math.random() * 11).toFixed(1)),
        temp: parseFloat((18 + Math.random() * 15).toFixed(1)),
        humidity: parseFloat((30 + Math.random() * 40).toFixed(1)),
        aqi: Math.floor(20 + Math.random() * 80)
      });
    }, 5000);
    
    // Initial data
    setData({
      uv: 7.2,
      temp: 24.5,
      humidity: 45,
      aqi: 42
    });

    return () => clearInterval(interval);
  }, []);

  const handleAssessment = async () => {
    setIsAssessing(true);
    try {
      const assessment = await personalizeRiskAssessment({
        uvIndex: data.uv,
        skinType,
        location
      });
      setRiskData(assessment);

      const recs = await actionableHealthRecommendations({
        riskAssessmentSummary: assessment.alertMessage,
        skinType,
        currentLocation: location
      });
      setRecommendations(recs);
    } catch (error) {
      console.error("Assessment failed", error);
    } finally {
      setIsAssessing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r hidden lg:flex flex-col">
        <div className="p-6 flex items-center gap-2 border-b">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">Guardian Sense</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-3 bg-secondary/50 text-accent">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('logs')}>
            <History className="w-4 h-4" />
            Logs
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('reports')}>
            <FileText className="w-4 h-4" />
            Reports
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveDialog('settings')}>
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </nav>
        <div className="p-4 border-t">
          <div className="p-4 rounded-xl bg-secondary/30 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">Skin: {skinType}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-auto">
        {/* Header */}
        <header className="h-16 border-b flex items-center justify-between px-8 sticky top-0 bg-background/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold font-headline">Live Environment Dashboard</h1>
            <Badge variant="outline" className="text-green-500 border-green-500/50 bg-green-500/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2" />
              ESP32 Connected
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Last update: Just now
            </div>
            <Button size="icon" variant="outline" onClick={() => handleAssessment()} disabled={isAssessing}>
              <RefreshCcw className={cn("w-4 h-4", isAssessing && "animate-spin")} />
            </Button>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Top Grid: Real-time Sensors */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SensorCard 
              title="UV Radiation" 
              value={data.uv} 
              unit="UVI" 
              icon={Sun} 
              colorClass="text-orange-500"
              description={data.uv > 6 ? "High exposure risk" : "Low exposure risk"}
            />
            <SensorCard 
              title="Temperature" 
              value={data.temp} 
              unit="°C" 
              icon={Thermometer} 
              colorClass="text-red-500"
            />
            <SensorCard 
              title="Humidity" 
              value={data.humidity} 
              unit="%" 
              icon={Droplets} 
              colorClass="text-blue-500"
            />
            <SensorCard 
              title="Air Quality" 
              value={data.aqi} 
              unit="AQI" 
              icon={Wind} 
              colorClass="text-accent"
              description="PM2.5 particles"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: AI Assessment */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="glass-panel overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="w-5 h-5 text-primary" />
                    24h Exposure Forecast
                  </CardTitle>
                  <CardDescription>Predicted UV Intensity vs Temperature trends</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <AreaChart data={history} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area type="monotone" dataKey="uv" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorUv)" />
                      <Line type="monotone" dataKey="temp" stroke="hsl(var(--primary))" dot={false} strokeWidth={2} />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Recommendations Section */}
              {recommendations && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-lg font-bold">Guardian Recommendations</h3>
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
                </div>
              )}
            </div>

            {/* Right: AI Agentic Risk Status */}
            <div className="space-y-8">
              <Card className="glass-panel border-accent/20">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg">Risk Assessment</CardTitle>
                    <Badge variant={riskData ? "default" : "secondary"}>
                      {isAssessing ? "Analyzing..." : (riskData?.riskLevel || "Ready")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!riskData && !isAssessing ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                        <AlertTriangle className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">Initial analysis required for personalized advice.</p>
                      <Button onClick={handleAssessment} className="w-full bg-primary">Analyze Risks</Button>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col items-center py-4 bg-background/40 rounded-2xl border">
                        <span className="text-sm text-muted-foreground mb-1 uppercase tracking-widest font-bold">Risk Level</span>
                        <span className={cn(
                          "text-4xl font-black mb-2",
                          riskData?.riskLevel === 'Low' && "text-green-500",
                          riskData?.riskLevel === 'Moderate' && "text-yellow-500",
                          riskData?.riskLevel === 'High' && "text-orange-500",
                          riskData?.riskLevel === 'Very High' && "text-red-500",
                          riskData?.riskLevel === 'Extreme' && "text-purple-500",
                        )}>
                          {riskData?.riskLevel}
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold flex items-center gap-2">
                          <Shield className="w-4 h-4 text-accent" />
                          Protective Alert
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed italic">
                          "{riskData?.alertMessage}"
                        </p>
                      </div>

                      <div className="pt-4 border-t space-y-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">User Profile</span>
                          <span className="font-medium">{skinType} • {location}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Privacy Mode</span>
                          <Badge variant="outline" className="text-[10px] py-0 border-accent/30 text-accent">BLOCKCHAIN PROTECTED</Badge>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Novelty Architecture Box */}
              <Card className="bg-secondary/20 border-white/5">
                <CardHeader className="p-4">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent" />
                    Agentic Novelty Mapping
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 text-[10px] space-y-2 text-muted-foreground font-mono">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>ESP32-CORE-STREAM_INIT</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>GEMINI-FLOW_RISK_SYNC</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>ZOD-SCHEMA_RECS_VAL</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Dialogs for "New Window" display */}
      <Dialog open={activeDialog === 'logs'} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <History className="w-5 h-5 text-accent" />
              System Logs
            </DialogTitle>
            <DialogDescription>Recent environmental events and AI processing history.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-auto pr-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-3 rounded-lg border bg-secondary/20 flex items-start gap-3">
                <Info className="w-4 h-4 mt-1 text-primary" />
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-bold font-mono">EVENT_UV_SPIKE_00{i}</span>
                    <span className="text-[10px] text-muted-foreground">Today, 14:{i * 10}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">UV Index reached {7 + i}.0. Triggered risk re-assessment flow with Gemini 1.5 Flash.</p>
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
              Environmental Health Reports
            </DialogTitle>
            <DialogDescription>Generated weekly and monthly health risk summaries.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <Card className="border-accent/20">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold">Weekly UV Exposure Summary</h4>
                  <p className="text-xs text-muted-foreground">March 1 - March 7, 2024</p>
                </div>
                <Button variant="outline" size="sm">Download PDF</Button>
              </CardContent>
            </Card>
            <Card className="border-accent/20">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold">Monthly Heat-Stress Analysis</h4>
                  <p className="text-xs text-muted-foreground">February 2024</p>
                </div>
                <Button variant="outline" size="sm">Download PDF</Button>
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
              Account Settings
            </DialogTitle>
            <DialogDescription>Personalize your health profile and sensor preferences.</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Skin Type</label>
              <select 
                className="w-full bg-secondary/50 border rounded-md p-2 text-sm"
                value={skinType}
                onChange={(e) => setSkinType(e.target.value)}
              >
                <option>Type I</option>
                <option>Type II</option>
                <option>Type III</option>
                <option>Type IV</option>
                <option>Type V</option>
                <option>Type VI</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Location</label>
              <input 
                className="w-full bg-secondary/50 border rounded-md p-2 text-sm"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="pt-4 border-t">
              <Button className="w-full" onClick={() => setActiveDialog(null)}>Save Changes</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
