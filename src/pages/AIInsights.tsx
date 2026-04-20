import { Activity, BrainCircuit, Users, TrendingUp, Target, AlertTriangle, BarChart3, PieChart, Zap, ArrowUpRight, ArrowDownRight, DollarSign, ShoppingCart, Globe, Clock } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

const aiPerformanceData = [
  { subject: "Accuracy", A: 92, fullMark: 100 },
  { subject: "Speed", A: 85, fullMark: 100 },
  { subject: "Reliability", A: 88, fullMark: 100 },
  { subject: "Scalability", A: 78, fullMark: 100 },
  { subject: "Cost Efficiency", A: 82, fullMark: 100 },
  { subject: "User Satisfaction", A: 95, fullMark: 100 },
];

const aiTrendData = [
  { month: "Jan", predictions: 1200, accuracy: 89 },
  { month: "Feb", predictions: 1350, accuracy: 91 },
  { month: "Mar", predictions: 1180, accuracy: 88 },
  { month: "Apr", predictions: 1520, accuracy: 93 },
  { month: "May", predictions: 1680, accuracy: 92 },
  { month: "Jun", predictions: 1842, accuracy: 94 },
];

export default function AIInsights() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="p-10 rounded-[2.5rem] bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl" />
        <div className="relative z-10">
          <h2 className="text-4xl font-black mb-2">AI Predictive Analytics Platform</h2>
          <p className="opacity-90 font-medium max-w-2xl">Advanced machine learning models for business intelligence, customer behavior prediction, and automated optimization</p>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "AI Predictions", val: "1,247", change: "+18.5%", icon: BrainCircuit, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Model Accuracy", val: "92.3%", change: "+2.1%", icon: Target, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Revenue Impact", val: "$45,890", change: "+12.8%", icon: DollarSign, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Processing Speed", val: "0.3s", change: "-15%", icon: Zap, color: "text-amber-600", bg: "bg-amber-50" },
        ].map((m, i) => (
          <Card key={i} className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden group hover:shadow-md transition-all duration-300 cursor-pointer">
            <CardContent className="p-7">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${m.bg} ${m.color}`}>
                  <m.icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1">
                  <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                  <Badge className="bg-emerald-50 text-emerald-600 border-none px-2 py-0.5 text-xs font-bold">{m.change}</Badge>
                </div>
              </div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{m.label}</p>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">{m.val}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section - Hatalı olan ve entegre edilen kısım burası */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-indigo-600" /> AI Performance Metrics
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={aiPerformanceData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: "#64748b" }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: "#64748b" }} />
                <Radar
                  name="Performance"
                  dataKey="A"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" /> AI Prediction Trends
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={aiTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis yAxisId="left" stroke="#64748b" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="predictions"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.4}
                  name="Predictions"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="accuracy"
                  stroke="#f59e0b"
                  fill="#f59e0b"
                  fillOpacity={0.4}
                  name="Accuracy (%)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Highlights & Optimization Cards */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-none shadow-sm bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-8 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <Badge className="bg-indigo-500/20 text-indigo-300 border-none px-4 py-1 text-[10px] font-bold uppercase tracking-widest mb-4">AI Alert</Badge>
                <h3 className="text-3xl font-bold text-white leading-tight">Revenue Optimization <br /> Opportunity Detected</h3>
              </div>
              <BarChart3 className="w-8 h-8 text-emerald-400" />
            </div>
            <p className="text-slate-300 max-w-md font-medium text-sm">AI models predict a 22% revenue increase through dynamic pricing and personalized recommendations.</p>
            <div className="flex gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
                <p className="text-white font-semibold text-sm">Potential Revenue</p>
                <p className="text-emerald-400 font-bold text-lg">$45,890</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
                <p className="text-white font-semibold text-sm">Customers Saved</p>
                <p className="text-emerald-400 font-bold text-lg">450</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8 border border-slate-100 hover:shadow-md transition-all duration-300">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
              <BrainCircuit className="w-4 h-4" /> Top Performing Model
            </div>
            <h4 className="text-2xl font-black text-slate-900">Churn Prediction</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                <span>Accuracy Rate</span>
                <span>92.3%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 w-[92.3%]" />
              </div>
            </div>
            <p className="text-slate-500 text-xs font-medium leading-relaxed mt-6 pb-4 border-t border-slate-100 pt-4">
              Identified 450 at-risk customers with 92.3% accuracy
            </p>
          </div>
        </Card>
      </div>

      {/* Model Status and Impact Sections */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
            <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-600" /> Model Performance Metrics
            </h4>
            <div className="space-y-4">
                {[
                    { name: "Churn Prediction", accuracy: "92.3%", precision: "89.7%", recall: "87.2%", f1Score: "88.4%", status: "Active" },
                    { name: "Recommendation Engine", accuracy: "91.8%", precision: "88.9%", recall: "86.7%", f1Score: "87.8%", status: "Active" },
                ].map((model, i) => (
                    <div key={i} className="border-b border-slate-100 pb-4 last:border-b-0">
                        <div className="flex items-center justify-between mb-2">
                            <p className="font-semibold text-slate-900">{model.name}</p>
                            <Badge className="bg-emerald-50 text-emerald-600 border-none ml-2">Active</Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-xs">
                            <div><p className="text-slate-500">Precision</p><p className="font-semibold">{model.precision}</p></div>
                            <div><p className="text-slate-500">Recall</p><p className="font-semibold">{model.recall}</p></div>
                            <div><p className="text-slate-500">F1-Score</p><p className="font-semibold">{model.f1Score}</p></div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
            <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-indigo-600" /> AI Impact Analysis
            </h4>
            <div className="space-y-4">
                {[
                    { metric: "Revenue Increase", value: "$45,890", percentage: 70, growth: 18.5 },
                    { metric: "Cost Reduction", value: "$12,450", percentage: 45, growth: 15.2 },
                ].map((impact, i) => (
                    <div key={i} className="border-b border-slate-100 pb-4 last:border-b-0">
                        <div className="flex items-center justify-between mb-2">
                            <p className="font-semibold text-slate-900">{impact.metric}</p>
                            <div className="text-right">
                                <span className="font-bold">{impact.value}</span>
                                <p className="text-xs text-emerald-600">+{impact.growth}%</p>
                            </div>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600" style={{ width: `${impact.percentage}%` }} />
                        </div>
                    </div>
                ))}
            </div>
        </Card>
      </div>

      {/* Alerts Section */}
      <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
        <h4 className="text-xl font-bold text-slate-900 mb-6">AI Alerts & Recommendations</h4>
        <div className="space-y-3">
          {[
            { title: "Inventory Alert", desc: "4 SKUs will run out of stock within 7 days", priority: "High", action: "Restock Now" },
            { title: "Conversion Drop", desc: "Checkout abandonment increased by 8%", priority: "Medium", action: "Optimize" },
          ].map((alert, i) => (
            <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <p className="font-semibold text-slate-900">{alert.title}</p>
                  <Badge className={alert.priority === "High" ? "bg-red-50 text-red-600 border-none" : "bg-amber-50 text-amber-600 border-none"}>
                    {alert.priority}
                  </Badge>
                </div>
                <p className="text-sm text-slate-500">{alert.desc}</p>
              </div>
              <Button size="sm" className="rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-semibold">
                {alert.action}
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}