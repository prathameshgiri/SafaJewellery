import { useState } from "react";
import { Search, ShoppingBag, Calendar, User, Eye, Edit2 } from "lucide-react";
import { orders as mockOrders } from "../../../shared/data";
import { cn } from "@/lib/utils";

export default function Orders() {
  const [orders, setOrders] = useState(mockOrders);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    order.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered": return "bg-green-50 text-green-700 border-green-200";
      case "Shipped": return "bg-blue-50 text-blue-700 border-blue-200";
      case "Pending": return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "Cancelled": return "bg-red-50 text-red-700 border-red-200";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-500">Manage and track customer orders</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search orders..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none shadow-sm"
          />
        </div>
      </div>

      <div className="bg-transparent sm:bg-white sm:border sm:border-gray-200 rounded-xl sm:shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto sm:overflow-visible">
          <table className="w-full text-left border-collapse">
            <thead className="hidden sm:table-header-group">
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Order ID</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Customer</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Date</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Total</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="flex flex-col gap-4 sm:table-row-group sm:gap-0 divide-y-0 sm:divide-y sm:divide-gray-200">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="flex flex-col sm:table-row bg-white border border-gray-200 sm:border-none rounded-xl sm:rounded-none p-4 sm:p-0 sm:hover:bg-gray-50 transition-colors group">
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Order ID</span>
                      <div className="flex items-center gap-2 font-medium text-gray-900">
                        <ShoppingBag className="w-4 h-4 text-gray-400" />
                        {order.id}
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Customer</span>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <User className="w-4 h-4 text-gray-400" />
                        {order.customerName}
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Date</span>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {new Date(order.date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 font-medium text-gray-900 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Total</span>
                      ₹{order.total.toLocaleString()}
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Status</span>
                      <select 
                        value={order.status}
                        onChange={(e) => {
                          const newStatus = e.target.value as any;
                          setOrders(orders.map(o => o.id === order.id ? { ...o, status: newStatus } : o));
                        }}
                        className={cn(
                          "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer outline-none appearance-none pr-6 bg-white",
                          getStatusColor(order.status)
                        )}
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 0.5rem center",
                          backgroundSize: "1em 1em"
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center pt-2 sm:pt-4 sm:text-right whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Actions</span>
                      <div className="flex items-center sm:justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">No orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
