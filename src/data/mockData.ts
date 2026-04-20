export const dashboardMetrics = {
  revenue: {
    total: 128430,
    change: 12.5,
    previousMonth: 114000,
    target: 150000,
  },
  orders: {
    total: 1842,
    change: 5.2,
    pendingShipment: 47,
    delivered: 1795,
  },
  customers: {
    total: 3847,
    change: 8.3,
    newThisMonth: 312,
    churnRate: 2.3,
  },
  avgOrderValue: 420.50,
};

export const revenueByCategory = [
  { name: "Electronics", revenue: 45200, percentage: 35.2, growth: 18.5 },
  { name: "Fashion", revenue: 32100, percentage: 25.0, growth: 12.3 },
  { name: "Home & Garden", revenue: 28400, percentage: 22.1, growth: 8.7 },
  { name: "Sports", revenue: 18200, percentage: 14.2, growth: -2.1 },
  { name: "Books", revenue: 4530, percentage: 3.5, growth: 5.2 },
];

export const topProducts = [
  { sku: "TSH-001", name: "Premium Cotton Tee", stock: 142, price: ".00", margin: "65%", status: "In Stock", sales: 487 },
  { sku: "WCH-092", name: "Smart Watch Series X", stock: 8, price: ".00", margin: "40%", status: "Low Stock", sales: 156 },
  { sku: "BPT-442", name: "Travel Backpack", stock: 0, price: ".00", margin: "55%", status: "Out of Stock", sales: 203 },
];

export const orders = [
  { id: "#77210", customer: "John Doe", total: ".00", method: "Credit Card", status: "Shipped", date: "Today, 14:20" },
  { id: "#77209", customer: "Alice Smith", total: ".50", method: "PayPal", status: "Pending", date: "Today, 12:05" },
  { id: "#77208", customer: "Bob Wilson", total: ".90", method: "Credit Card", status: "Delivered", date: "Yesterday" },
];

export const geographicData = [
  { region: "North America", revenue: 83279, percentage: 64.8 },
  { region: "Europe", revenue: 32107, percentage: 25.0 },
  { region: "Asia Pacific", revenue: 10584, percentage: 8.2 },
  { region: "Latin America", revenue: 2460, percentage: 1.9 },
];
