import { Card, CardContent } from "../components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Badge } from "../components/ui/badge";
import { Package, TrendingUp, AlertTriangle, MoreHorizontal, Plus, Filter, DollarSign, ShoppingCart, BarChart3, PieChart, Target, Zap, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "../components/ui/button";

const products = [
  { sku: "TSH-001", name: "Premium Cotton Tee", category: "Fashion", stock: 142, price: "$45.00", margin: "65%", status: "In Stock", sales: 487, revenue: "$21,915", growth: 12.3 },
  { sku: "WCH-092", name: "Smart Watch Series X", category: "Electronics", stock: 8, price: "$299.00", margin: "40%", status: "Low Stock", sales: 156, revenue: "$46,644", growth: 8.7 },
  { sku: "BPT-442", name: "Travel Backpack", category: "Home & Garden", stock: 0, price: "$89.00", margin: "55%", status: "Out of Stock", sales: 203, revenue: "$18,067", growth: -2.1 },
  { sku: "SNK-205", name: "Running Shoes Pro", category: "Sports", stock: 64, price: "$125.00", margin: "45%", status: "In Stock", sales: 145, revenue: "$18,125", growth: 15.2 },
  { sku: "LMP-810", name: "LED Desk Lamp", category: "Electronics", stock: 228, price: "$42.50", margin: "58%", status: "In Stock", sales: 312, revenue: "$13,260", growth: 22.1 },
];

const productSalesData = [
  { product: "iPhone 15", sales: 245 },
  { product: "MacBook Pro", sales: 89 },
  { product: "AirPods", sales: 456 },
  { product: "iPad Air", sales: 178 },
  { product: "Apple Watch", sales: 312 },
];

const inventoryTrendData = [
  { month: "Jan", inStock: 1200, lowStock: 45, outOfStock: 8 },
  { month: "Feb", inStock: 1180, lowStock: 52, outOfStock: 12 },
  { month: "Mar", inStock: 1150, lowStock: 38, outOfStock: 15 },
  { month: "Apr", inStock: 1220, lowStock: 41, outOfStock: 6 },
  { month: "May", inStock: 1280, lowStock: 35, outOfStock: 4 },
  { month: "Jun", inStock: 1350, lowStock: 28, outOfStock: 2 },
];

export default function Products() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900">Advanced Inventory Management</h2>
          <p className="text-slate-500 font-medium">Comprehensive product catalog and stock optimization</p>
        </div>
        <div className="flex gap-3">
          <Badge className="bg-indigo-50 text-indigo-600 border-none px-4 py-2 text-sm font-semibold">Live Stock</Badge>
          <Badge className="bg-slate-50 text-slate-600 border-none px-4 py-2 text-sm font-semibold">Auto Alerts</Badge>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Products", val: "42", change: "+3", icon: Package, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Total Value", val: "$234,890", change: "+12.5%", icon: DollarSign, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Low Stock Items", val: "3", change: "-1", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Out of Stock", val: "2", change: "0", icon: Package, color: "text-rose-600", bg: "bg-rose-50" },
        ].map((m, i) => (
          <Card key={i} className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden group hover:shadow-md transition-all duration-300">
            <CardContent className="p-7">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${m.bg} ${m.color}`}><m.icon className="w-6 h-6" /></div>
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

      {/* Hero & Best Seller Section */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-none shadow-sm bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-8 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-10" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <Badge className="bg-indigo-500/20 text-indigo-300 border-none px-4 py-1 text-[10px] font-bold uppercase tracking-widest mb-4">Stock Alert</Badge>
                <h3 className="text-3xl font-bold text-white leading-tight">Critical Stock Levels</h3>
              </div>
              <BarChart3 className="w-8 h-8 text-emerald-400" />
            </div>
            <p className="text-slate-300 max-w-md font-medium text-sm">3 products are running low on stock. Smart Watch Series X has only 8 units remaining.</p>
            <div className="flex gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
                <p className="text-white font-semibold text-sm">Low Stock</p>
                <p className="text-amber-400 font-bold text-lg">3 items</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
                <p className="text-white font-semibold text-sm">Out of Stock</p>
                <p className="text-rose-400 font-bold text-lg">2 items</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8 flex flex-col justify-between border border-slate-100 transition-all duration-300">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm"><Target className="w-4 h-4" /> Best Seller</div>
            <h4 className="text-2xl font-black text-slate-900">LED Desk Lamp</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-slate-500 uppercase"><span>Monthly Sales</span><span>312 units</span></div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 w-[78%]" />
              </div>
            </div>
            <p className="text-slate-500 text-xs font-medium mt-6 pt-4 border-t border-slate-100">Top performing product with 22.1% growth this month.</p>
          </div>
        </Card>
      </div>

      {/* Entegre Edilen Grafikler */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" /> Top Product Sales
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productSalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="product" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "white", border: "none", borderRadius: "12px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} />
                <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
          <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" /> Inventory Trends
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={inventoryTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "white", border: "none", borderRadius: "12px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} />
                <Line type="monotone" dataKey="inStock" stroke="#10b981" strokeWidth={3} dot={{ fill: "#10b981", r: 4 }} name="In Stock" />
                <Line type="monotone" dataKey="lowStock" stroke="#f59e0b" strokeWidth={3} dot={{ fill: "#f59e0b", r: 4 }} name="Low Stock" />
                <Line type="monotone" dataKey="outOfStock" stroke="#ef4444" strokeWidth={3} dot={{ fill: "#ef4444", r: 4 }} name="Out of Stock" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Product Performance List */}
      <Card className="border-none shadow-sm bg-white rounded-[2.5rem] p-8">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-bold text-slate-900">Product Performance</h4>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-2xl h-11 px-4"><Filter className="w-4 h-4" /></Button>
            <Button className="rounded-2xl bg-indigo-600 text-white font-bold h-11 px-6"><Plus className="w-4 h-4 mr-2" /> Add Product</Button>
          </div>
        </div>
        <div className="space-y-4">
          {products.map((p, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-all bg-white border border-slate-50 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0"><Package className="w-8 h-8 text-slate-400" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-bold text-slate-900">{p.name}</h4>
                      <Badge className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase border-none ${p.status === "In Stock" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>{p.status}</Badge>
                    </div>
                    <p className="text-xs text-slate-500">SKU: {p.sku} | {p.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-400 uppercase">Revenue</p>
                    <p className="text-lg font-black text-slate-900">{p.revenue}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-xl"><MoreHorizontal className="w-5 h-5 text-slate-400" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}