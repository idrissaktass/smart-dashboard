import { SidebarProvider, SidebarTrigger } from "./ui/sidebar"
import { AppSidebar } from "./AppSidebar"
import { Bell, Search } from "lucide-react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-linear-to-br from-slate-50 to-slate-100">
        <AppSidebar />
        <main className="flex-1 overflow-x-hidden">
          {/* Header Bar */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/40 bg-white/80 px-4 backdrop-blur-md md:px-8 shadow-sm">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="h-9 w-9 rounded-xl border border-slate-200 bg-white text-slate-400 shadow-sm transition-all hover:bg-slate-50 hover:text-indigo-600 active:scale-95" />
              <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-xl px-4 h-10 flex-1 max-w-xs">
                <Search className="w-4 h-4 text-slate-400" />
                <input type="text" placeholder="Search orders, products..." className="bg-transparent outline-none text-sm w-full text-slate-700 placeholder-slate-400" />
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="rounded-xl h-9 w-9 relative">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl h-9 w-9 hover:bg-slate-100">
                <div className="w-5 h-5 rounded-full bg-linear-to-br from-indigo-400 to-purple-500"></div>
              </Button>
            </div>
          </header>
          
          <div className="flex-1 w-full flex justify-center overflow-y-auto">
            <div className="w-full max-w-6xl px-4 md:px-8 lg:px-10 py-6 md:py-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
