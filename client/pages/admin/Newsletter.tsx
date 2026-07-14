import { useState } from "react";
import { Search, Mail, Calendar, Trash2, Send } from "lucide-react";
import { newsletterSubscribers as mockSubscribers } from "../../../shared/data";

export default function Newsletter() {
  const [subscribers, setSubscribers] = useState(mockSubscribers);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSubscribers = subscribers.filter(sub => 
    sub.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to remove this subscriber?")) {
      setSubscribers(subscribers.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Newsletter Subscribers</h1>
          <p className="text-sm text-gray-500">Manage your mailing list</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search emails..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none shadow-sm"
            />
          </div>
          <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm shrink-0">
            <Send className="w-4 h-4" /> <span className="hidden sm:inline">Send Campaign</span>
          </button>
        </div>
      </div>

      <div className="bg-transparent sm:bg-white sm:border sm:border-gray-200 rounded-xl sm:shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto sm:overflow-visible">
          <table className="w-full text-left border-collapse">
            <thead className="hidden sm:table-header-group">
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Email Address</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Subscribed On</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="flex flex-col gap-4 sm:table-row-group sm:gap-0 divide-y-0 sm:divide-y sm:divide-gray-200">
              {filteredSubscribers.length > 0 ? (
                filteredSubscribers.map((sub) => (
                  <tr key={sub.id} className="flex flex-col sm:table-row bg-white border border-gray-200 sm:border-none rounded-xl sm:rounded-none p-4 sm:p-0 sm:hover:bg-gray-50 transition-colors group">
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Email</span>
                      <div className="flex items-center gap-3 font-medium text-gray-900">
                        <Mail className="w-4 h-4 text-gray-400" />
                        {sub.email}
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Date</span>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {new Date(sub.subscribedAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center pt-2 sm:pt-4 sm:text-right whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Actions</span>
                      <button onClick={() => handleDelete(sub.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100" title="Remove Subscriber">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={3} className="px-6 py-12 text-center text-gray-500">No subscribers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
