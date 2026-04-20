import { LayoutDashboard, ShoppingCart, Package, BrainCircuit, Zap, Users, TrendingUp } from "lucide-react"
import { useDashboardStore } from "../store/useDashboardStore"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "./ui/sidebar"
import { Avatar, AvatarFallback } from "./ui/avatar"

const items = [
  { title: "Overview", icon: LayoutDashboard },
  { title: "Products", icon: Package },
  { title: "Orders", icon: ShoppingCart },
  { title: "Customers", icon: Users },
  { title: "Analytics", icon: TrendingUp },
  { title: "AI Insights", icon: BrainCircuit },
]

export function AppSidebar() {
  const { activePage, setActivePage } = useDashboardStore();

  return (
    <Sidebar className="border-r border-slate-200/50 bg-white/80 backdrop-blur-xl">
      <SidebarHeader className="p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200">
            <Zap className="h-6 w-6 fill-current" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">SmartDash</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-4">
        <SidebarMenu className="gap-2">
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                onClick={() => setActivePage(item.title)}
                className={`rounded-xl h-12 transition-all duration-300 ${
                  activePage === item.title 
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-100 hover:text-indigo-400" 
                  : "hover:bg-indigo-50 text-slate-500 hover:text-indigo-400"
                }`}
              >
                <div className="flex items-center gap-3 px-2">
                  <item.icon className="w-5 h-5" />
                  <span className="font-semibold text-sm">{item.title}</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 rounded-xl p-3 hover:bg-slate-50 transition-all cursor-pointer">
          <Avatar className="h-9 w-9"><AvatarFallback className="bg-indigo-100 text-indigo-600 font-bold text-sm">AD</AvatarFallback></Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">Admin</p>
            <p className="text-xs text-slate-500 truncate">admin@smartdash.com</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
