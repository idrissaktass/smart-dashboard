import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Badge } from "../components/ui/badge";
import { 
  TrendingUp, TrendingDown, Globe, Users, ShoppingCart, 
  DollarSign, Activity, ArrowUpRight, BarChart3, PieChart as PieIcon, 
  Target, Zap 
} from "lucide-react";

// Mock Data
const performanceData = [
  { week: "Week 1", revenue: 28500, users: 1200, conversion: 3.2 },
  { week: "Week 2", revenue: 31200, users: 1350, conversion: 3.5 },
  { week: "Week 3", revenue: 29800, users: 1280, conversion: 3.1 },
  { week: "Week 4", revenue: 42580, users: 1520, conversion: 3.8 },
];

const categoryData = [
  { name: "Electronics", value: 35, color: "#6366f1" },
  { name: "Clothing", value: 28, color: "#10b981" },
  { name: "Home & Garden", value: 20, color: "#f59e0b" },
  { name: "Sports", value: 12, color: "#ef4444" },
  { name: "Books", value: 5, color: "#8b5cf6" },
];

export default function Analytics() {
  return (
    <div className="w-full space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900">Advanced Analytics</h2>
          <p className="text-slate-500 font-medium">Comprehensive insights into your business performance</p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-indigo-50 text-indigo-600 border-none px-4 py-2 text-sm font-semibold">Last 30 Days</Badge>
          <Badge className="bg-slate-50 text-slate-600 border-none px-4 py-2 text-sm font-semibold">Real-time</Badge>
        </div>
      </div>

      {/* Metric Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Weekly Revenue", val: "$42,580", change: "+12.5%", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Avg Order Value", val: "$420.50", change: "+5.2%", icon: ShoppingCart, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Customer Retention", val: "87.3%", change: "+8.3%", icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Conversion Rate", val: "3.42%", change: "+0.8%", icon: Activity, color: "text-amber-600", bg: "bg-amber-50" },
        ].map((m, i) => (
          <Card key={i} className="border-none shadow-sm bg-white rounded-[2rem] hover:shadow-md transition-all duration-300">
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

      {/* Main Charts Row */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Performance Area Chart */}
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" /> Performance Trends
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} fillOpacity={0.1} fill="#10b981" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category Distribution Pie Chart */}
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-emerald-600" /> Category Distribution
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
            {categoryData.map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                <span className="text-xs font-bold text-slate-600 truncate">{item.name}</span>
                <span className="text-xs text-slate-400 ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Alert & Geographic Row */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-none shadow-sm bg-slate-900 rounded-[2.5rem] p-8 relative overflow-hidden group">
          <div className="relative z-10 space-y-6">
            <Badge className="bg-indigo-500/20 text-indigo-300 border-none px-4 py-1 text-[10px] font-bold uppercase tracking-widest">Performance Alert</Badge>
            <h3 className="text-3xl font-bold text-white leading-tight">Revenue Exceeding Targets</h3>
            <p className="text-slate-400 max-w-md font-medium text-sm">Monthly revenue has increased by 18.5% compared to last quarter. CAC decreased by 12%.</p>
            <div className="flex gap-4">
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                 <p className="text-emerald-400 text-xl font-bold">$128K</p>
                 <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Current</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                 <p className="text-white text-xl font-bold">$150K</p>
                 <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Target</p>
              </div>
            </div>
          </div>
          <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-20" />
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8 flex flex-col justify-between border border-slate-100">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
              <Globe className="w-4 h-4" /> Top Geographic Market
            </div>
            <h4 className="text-2xl font-black text-slate-900">North America</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest">
                <span>Market Share</span>
                <span>65%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 w-[65%]" />
              </div>
            </div>
          </div>
          <p className="text-slate-400 text-xs font-medium leading-relaxed mt-4 italic">US & Canada markets show 15% higher AOV compared to EU.</p>
        </Card>
      </div>

      {/* Additional Stats Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 pb-10">
        {[
          { label: "Return Rate", val: "2.1%", change: "-0.3%", icon: Zap },
          { label: "Abandoned Cart", val: "18.5%", change: "-1.2%", icon: Activity },
          { label: "Avg Session", val: "4m 32s", change: "+12s", icon: PieIcon },
          { label: "Bounce Rate", val: "23.4%", change: "+2.1%", icon: BarChart3 },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm bg-white rounded-[2rem] p-6 hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-slate-900">{stat.val}</p>
                <p className={`text-xs font-semibold mt-1 ${stat.change.startsWith('+') && i === 3 ? 'text-red-600' : 'text-emerald-600'}`}>
                  {stat.change}
                </p>
              </div>
              <stat.icon className="w-8 h-8 text-slate-200" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}