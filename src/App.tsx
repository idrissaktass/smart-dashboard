import DashboardLayout from "./components/DashboardLayout";
import { useDashboardStore } from "./store/useDashboardStore";
import Overview from "./pages/Overview";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";
import Analytics from "./pages/Analytics";
import AIInsights from "./pages/AIInsights";

function App() {
  const activePage = useDashboardStore((state) => state.activePage);

  return (
    <DashboardLayout>
              {activePage === "Overview" && <Overview />}
      {activePage === "Products" && <Products />}
      {activePage === "Orders" && <Orders />}
      {activePage === "Customers" && <Customers />}
      {activePage === "Analytics" && <Analytics />}
      {activePage === "AI Insights" && <AIInsights />}
    </DashboardLayout>
  );
}

export default App;
