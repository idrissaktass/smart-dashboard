import { Card, CardContent } from "../components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { DollarSign, ShoppingCart, Users, Activity, ArrowUpRight, ArrowDownRight, BrainCircuit, Globe, TrendingUp, AlertCircle, BarChart3 } from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 85000, orders: 1200 },
  { month: "Feb", revenue: 92000, orders: 1350 },
  { month: "Mar", revenue: 88000, orders: 1280 },
  { month: "Apr", revenue: 105000, orders: 1520 },
  { month: "May", revenue: 118000, orders: 1680 },
  { month: "Jun", revenue: 128430, orders: 1842 },
];

export default function Overview() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900">Dashboard Overview</h2>
          <p className="text-slate-500 font-medium">Real-time performance metrics across all sales channels</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-100 rounded-2xl h-12 px-6 font-bold text-white transition-all active:scale-95">
          <BrainCircuit className="mr-2 h-5 w-5" /> AI Insights
        </Button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Net Revenue", val: "$128,430", change: "+12.5%", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Total Orders", val: "1,842", change: "+5.2%", icon: ShoppingCart, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Active Customers", val: "3,847", change: "+8.3%", icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Conversion Rate", val: "3.42%", change: "+0.8%", icon: Activity, color: "text-amber-600", bg: "bg-amber-50" },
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

      {/* Main Alert and Market Insights */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-none shadow-sm bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-8 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <Badge className="bg-indigo-500/20 text-indigo-300 border-none px-4 py-1 text-[10px] font-bold uppercase tracking-widest mb-4">Stock Alert</Badge>
                <h3 className="text-3xl font-bold text-white leading-tight">Stock replenishment <br /> required urgently</h3>
              </div>
              <AlertCircle className="w-8 h-8 text-amber-400" />
            </div>
            <p className="text-slate-300 max-w-md font-medium text-sm">AI analysis suggests that 4 major SKUs will be out of stock within 5 days based on current sales velocity.</p>
            <div className="flex gap-3">
              <Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-2xl px-6 h-11 font-semibold shadow-lg">Automate Reorder</Button>
              <Button variant="outline" className="text-white border-slate-600 hover:bg-slate-800 rounded-2xl px-6 h-11 font-semibold">View Details</Button>
            </div>
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8 flex flex-col justify-between border border-slate-100 hover:shadow-md transition-all duration-300">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
              <Globe className="w-4 h-4" /> Top Market
            </div>
            <h4 className="text-2xl font-black text-slate-900">North America</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                <span>Market Share</span>
                <span>64.8%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 w-[64.8%]" />
              </div>
            </div>
            <p className="text-slate-500 text-xs font-medium leading-relaxed mt-6 pb-4 border-t border-slate-100 pt-4">
              Hottest region with 15% higher AOV compared to European markets
            </p>
          </div>
        </Card>
      </div>

      {/* Data Visualization Charts */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" /> Revenue Trend
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ fill: "#6366f1", strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: "#6366f1", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-600" /> Monthly Orders
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <Bar dataKey="orders" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Performance Summary Stats */}
      <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
        <h4 className="text-xl font-bold text-slate-900 mb-6">Performance Summary</h4>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
          {[
            { title: "Avg Order Value", value: "$420.50", change: "+2.1%", status: "up" },
            { title: "Return Rate", value: "2.1%", change: "-0.3%", status: "down" },
            { title: "Cart Abandonment", value: "18.5%", change: "-1.2%", status: "down" },
          ].map((stat, i) => (
            <div key={i} className="border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-6 last:border-r-0">
              <p className="text-sm text-slate-500 font-semibold mb-1">{stat.title}</p>
              <div className="flex items-end gap-3">
                <h4 className="text-3xl font-black text-slate-900">{stat.value}</h4>
                <span className="text-sm font-bold flex items-center gap-1 mb-1 text-emerald-600">
                  {stat.status === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}