import { Card, CardContent } from "../components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { CreditCard, Truck, Clock, CheckCircle2, Eye, Download, Filter, DollarSign, ShoppingCart, BarChart3, PieChart, Target, Zap, ArrowUpRight, ArrowDownRight, TrendingUp, Users } from "lucide-react";
import { Button } from "../components/ui/button";

const orders = [
  { id: "#77210", user: "John Doe", email: "john@example.com", total: "$542.00", items: 3, method: "Credit Card", status: "Shipped", date: "Today, 14:20", tracking: "TRK987654321", region: "North America" },
  { id: "#77209", user: "Alice Smith", email: "alice@example.com", total: "$120.50", items: 1, method: "PayPal", status: "Pending", date: "Today, 12:05", tracking: null, region: "Europe" },
  { id: "#77208", user: "Bob Wilson", email: "bob@example.com", total: "$89.90", items: 2, method: "Credit Card", status: "Delivered", date: "Yesterday", tracking: "TRK987654320", region: "North America" },
  { id: "#77207", user: "Sarah Johnson", email: "sarah@example.com", total: "$745.20", items: 4, method: "Apple Pay", status: "Processing", date: "Mar 18, 09:15", tracking: null, region: "Asia Pacific" },
  { id: "#77206", user: "Michael Brown", email: "michael@example.com", total: "$267.50", items: 2, method: "Credit Card", status: "Delivered", date: "Mar 17, 16:40", tracking: "TRK987654319", region: "Europe" },
];

const orderValueData = [
  { orderValue: 50, processingTime: 2.3, status: "completed" },
  { orderValue: 120, processingTime: 3.1, status: "completed" },
  { orderValue: 85, processingTime: 1.8, status: "completed" },
  { orderValue: 200, processingTime: 4.2, status: "completed" },
  { orderValue: 75, processingTime: 2.7, status: "completed" },
  { orderValue: 150, processingTime: 3.5, status: "completed" },
  { orderValue: 95, processingTime: 2.1, status: "completed" },
  { orderValue: 180, processingTime: 3.8, status: "completed" },
  { orderValue: 65, processingTime: 1.9, status: "completed" },
  { orderValue: 220, processingTime: 4.5, status: "completed" },
];

const orderTrendData = [
  { hour: "9AM", orders: 12, avgValue: 125 },
  { hour: "10AM", orders: 18, avgValue: 142 },
  { hour: "11AM", orders: 25, avgValue: 158 },
  { hour: "12PM", orders: 32, avgValue: 165 },
  { hour: "1PM", orders: 28, avgValue: 152 },
  { hour: "2PM", orders: 22, avgValue: 138 },
  { hour: "3PM", orders: 19, avgValue: 145 },
  { hour: "4PM", orders: 15, avgValue: 132 },
  { hour: "5PM", orders: 8, avgValue: 118 },
];

export default function Orders() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900">Advanced Order Management</h2>
          <p className="text-slate-500 font-medium">Comprehensive order tracking and fulfillment analytics</p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-indigo-50 text-indigo-600 border-none px-4 py-2 text-sm font-semibold">Real-time</Badge>
          <Badge className="bg-slate-50 text-slate-600 border-none px-4 py-2 text-sm font-semibold">Auto Updates</Badge>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Orders", val: "1,842", change: "+12.5%", icon: ShoppingCart, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Revenue", val: "$128,450", change: "+8.3%", icon: DollarSign, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Avg Order Value", val: "$420.50", change: "+5.2%", icon: Target, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Conversion Rate", val: "3.42%", change: "+0.8%", icon: TrendingUp, color: "text-amber-600", bg: "bg-amber-50" },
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

      {/* Hero Performance Card */}
      <div className="grid gap-12 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-none shadow-sm bg-linear-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-8 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-all duration-300" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <Badge className="bg-indigo-500/20 text-indigo-300 border-none px-4 py-1 text-[10px] font-bold uppercase tracking-widest mb-4">Order Alert</Badge>
                <h3 className="text-3xl font-bold text-white leading-tight">Order Fulfillment <br /> Performance</h3>
              </div>
              <BarChart3 className="w-8 h-8 text-emerald-400" />
            </div>
            <p className="text-slate-300 max-w-md font-medium text-sm">Order processing time has improved by 15% this month. 94.2% of orders are being fulfilled within 24 hours.</p>
            <div className="flex gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
                <p className="text-white font-semibold text-sm">Avg Processing</p>
                <p className="text-emerald-400 font-bold text-lg">4.2 hrs</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
                <p className="text-white font-semibold text-sm">On-time Delivery</p>
                <p className="text-emerald-400 font-bold text-lg">94.2%</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8 flex flex-col justify-between border border-slate-100 hover:shadow-md transition-all duration-300">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
              <Target className="w-4 h-4" /> Top Region
            </div>
            <h4 className="text-2xl font-black text-slate-900">North America</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                <span>Order Volume</span>
                <span>64.8%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 w-[64.8%]" />
              </div>
            </div>
            <p className="text-slate-500 text-xs font-medium leading-relaxed mt-6 pb-4 border-t border-slate-100 pt-4">
              Leading region with $83,279 in monthly revenue
            </p>
          </div>
        </Card>
      </div>

      {/* Entegre Edilen Grafikler */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-600" /> Order Value vs Processing Time
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={orderValueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="orderValue" name="Order Value ($)" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="processingTime" name="Processing Time (hrs)" stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <Scatter dataKey="processingTime" fill="#6366f1" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" /> Daily Order Flow
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={orderTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="hour" stroke="#64748b" fontSize={12} />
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
                <Line yAxisId="left" type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} dot={{ fill: "#10b981" }} name="Orders" />
                <Line yAxisId="right" type="monotone" dataKey="avgValue" stroke="#f59e0b" strokeWidth={3} dot={{ fill: "#f59e0b" }} name="Avg Value ($)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Status Distribution Sections */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" /> Order Status Distribution
          </h4>
          <div className="space-y-4">
            {[
              { status: "Delivered", count: 1420, percentage: 77.2, color: "bg-emerald-600", growth: 8.3 },
              { status: "Shipped", count: 256, percentage: 13.9, color: "bg-blue-600", growth: 12.1 },
            ].map((stat, i) => (
              <div key={i} className="border-b border-slate-100 pb-4 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-slate-900">{stat.status}</p>
                  <div className="text-right">
                    <span className="font-bold">{stat.percentage}%</span>
                  </div>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${stat.color}`} style={{ width: `${stat.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-indigo-600" /> Payment Methods
          </h4>
          <div className="space-y-4">
            {[
              { method: "Credit Card", count: 1204, percentage: 65.4 },
              { method: "PayPal", count: 398, percentage: 21.6 },
            ].map((pay, i) => (
              <div key={i} className="border-b border-slate-100 pb-4 last:border-b-0">
                <p className="font-semibold text-slate-900 mb-2">{pay.method}</p>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{ width: `${pay.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Orders Table */}
      <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-bold text-slate-900">Recent Orders</h4>
          <Button variant="outline" className="rounded-2xl h-11 px-4">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-400 text-[11px] uppercase font-bold tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-8 py-5">Order ID & Customer</th>
                <th className="px-8 py-5 text-center">Items</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/30 transition-all">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10"><AvatarFallback className="bg-indigo-100 text-indigo-600 font-bold">{o.user[0]}</AvatarFallback></Avatar>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{o.id}</p>
                        <p className="text-xs text-slate-500">{o.user}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <Badge className="bg-slate-100 text-slate-600">{o.items}</Badge>
                  </td>
                  <td className="px-8 py-6">
                    <Badge className="rounded-full px-3 py-1 text-[10px] uppercase font-bold">{o.status}</Badge>
                  </td>
                  <td className="px-8 py-6 text-right font-black text-lg">{o.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}