import { Card, CardContent } from "../components/ui/card";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Mail, Phone, Calendar, ShoppingBag, DollarSign, MoreHorizontal, UserPlus, Users, TrendingUp, Target, BarChart3, Zap, ArrowUpRight, ArrowDownRight, Globe } from "lucide-react";

const customers = [
  {
    id: "CUST001",
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    joinDate: "Jan 15, 2024",
    orders: 12,
    spent: "$4,850.00",
    segment: "VIP",
    status: "Active",
    region: "North America",
    lastOrder: "Today",
  },
  {
    id: "CUST002",
    name: "Alice Smith",
    email: "alice@example.com",
    phone: "+1 (555) 234-5678",
    joinDate: "Feb 03, 2024",
    orders: 5,
    spent: "$1,240.50",
    segment: "Premium",
    status: "Active",
    region: "Europe",
    lastOrder: "Yesterday",
  },
  // ... diğer customer verileri
];

const customerSegmentData = [
  { name: "VIP", value: 25, color: "#6366f1" },
  { name: "Regular", value: 45, color: "#10b981" },
  { name: "New", value: 20, color: "#f59e0b" },
  { name: "At Risk", value: 10, color: "#ef4444" },
];

const customerRegionData = [
  { region: "North America", customers: 1250, revenue: 45000 },
  { region: "Europe", customers: 980, revenue: 38000 },
  { region: "Asia Pacific", customers: 1450, revenue: 52000 },
  { region: "Latin America", customers: 320, revenue: 12000 },
  { region: "Middle East", customers: 180, revenue: 8500 },
];

export default function Customers() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900">Advanced Customer Analytics</h2>
          <p className="text-slate-500 font-medium">Comprehensive customer insights and segmentation</p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-indigo-50 text-indigo-600 border-none px-4 py-2 text-sm font-semibold">Live Data</Badge>
          <Badge className="bg-slate-50 text-slate-600 border-none px-4 py-2 text-sm font-semibold">Real-time</Badge>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Customers", val: "5,942", change: "+8.3%", icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Active Customers", val: "4,567", change: "+12.1%", icon: Target, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Avg Lifetime Value", val: "$2,450", change: "+15.2%", icon: DollarSign, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Retention Rate", val: "87.3%", change: "+5.8%", icon: TrendingUp, color: "text-amber-600", bg: "bg-amber-50" },
        ].map((m, i) => (
          <Card key={i} className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden group hover:shadow-md transition-all duration-300">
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

      {/* Charts Section - Entegre Edilen Kısım */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-600" /> Customer Segments
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={customerSegmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {customerSegmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                  formatter={(value) => [`${value}%`, "Percentage"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {customerSegmentData.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm font-medium text-slate-600">{item.name}</span>
                <span className="text-sm text-slate-400 ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-600" /> Regional Distribution
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={customerRegionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="region" stroke="#64748b" fontSize={10} angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <Bar dataKey="customers" fill="#10b981" radius={[4, 4, 0, 0]} name="Customers" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Main Table Section */}
      <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-bold text-slate-900">Customer Directory</h4>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-2xl h-11 px-4">
              <Mail className="w-4 h-4" />
            </Button>
            <Button className="rounded-2xl bg-indigo-600 text-white font-bold h-11 px-6">
              <UserPlus className="w-4 h-4 mr-2" /> Add Customer
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-400 text-[11px] uppercase font-bold tracking-widest">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Region</th>
                <th className="px-6 py-4 text-center">Orders</th>
                <th className="px-6 py-4 text-right">Total Spent</th>
                <th className="px-6 py-4">Segment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/30 transition-all">
                  <td className="px-16 py-5">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9"><AvatarFallback className="bg-indigo-100 text-indigo-600 font-bold">{c.name[0]}</AvatarFallback></Avatar>
                      <div><p className="font-semibold text-slate-900">{c.name}</p><p className="text-xs text-slate-500">{c.id}</p></div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-xs text-slate-600">{c.email}</td>
                  <td className="px-6 py-5 text-xs font-medium">{c.region}</td>
                  <td className="px-6 py-5 text-center"><Badge className="bg-slate-100 text-slate-600">{c.orders}</Badge></td>
                  <td className="px-6 py-5 text-right font-black">{c.spent}</td>
                  <td className="px-6 py-5">
                    <Badge className="rounded-full px-3 py-1 text-[10px] uppercase">{c.segment}</Badge>
                  </td>
                  <td className="px-6 py-5">
                    <Badge className={`rounded-full px-3 py-1 text-[10px] ${c.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>{c.status}</Badge>
                  </td>
                  <td className="px-6 py-5"><Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4 text-slate-400" /></Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Footer Quick Stats */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none shadow-sm bg-white rounded-[2rem] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Churn Rate</p>
              <p className="text-2xl font-black text-slate-900">4.2%</p>
            </div>
            <Zap className="w-8 h-8 text-slate-400" />
          </div>
        </Card>
        {/* Diğer alt kartlar... */}
      </div>
    </div>
  );
}