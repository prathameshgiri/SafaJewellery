import { ArrowUpRight, Users, ShoppingCart, DollarSign, Package } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { name: "Total Revenue", value: "₹2,45,000", change: "+12.5%", icon: DollarSign },
    { name: "Total Orders", value: "124", change: "+8.2%", icon: ShoppingCart },
    { name: "Active Users", value: "892", change: "+15.3%", icon: Users },
    { name: "Products", value: "45", change: "+2.1%", icon: Package },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-sm text-gray-500">Welcome to your admin dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="flex items-center text-sm font-medium text-green-600">
                {stat.change}
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{stat.name}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0 last:pb-0">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">New order #ORD-00{i} received</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top Selling Products</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 py-2">
                <div className="w-12 h-12 bg-gray-100 rounded-lg"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Gold Rani Haar</p>
                  <p className="text-xs text-gray-500">45 sales this week</p>
                </div>
                <div className="text-sm font-bold text-gray-900">₹45,000</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
