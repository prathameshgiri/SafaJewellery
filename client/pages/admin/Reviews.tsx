import { useState } from "react";
import { Search, Star, Trash2, CheckCircle, MessageSquare } from "lucide-react";
import { testimonials as mockReviews } from "../../../shared/data";

export default function Reviews() {
  const [reviews, setReviews] = useState(mockReviews.map(r => ({ ...r, approved: false })));
  const [searchQuery, setSearchQuery] = useState("");

  const filteredReviews = reviews.filter(review => 
    review.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    review.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
    review.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApprove = (index: number) => {
    setReviews(reviews.map((r, i) => i === index ? { ...r, approved: true } : r));
  };

  const handleDelete = (index: number) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      setReviews(reviews.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Reviews</h1>
          <p className="text-sm text-gray-500">Manage and moderate product feedback</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search reviews..." 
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
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Customer</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Product</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Rating</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Review</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="flex flex-col gap-4 sm:table-row-group sm:gap-0 divide-y-0 sm:divide-y sm:divide-gray-200">
              {filteredReviews.length > 0 ? (
                filteredReviews.map((review, index) => (
                  <tr key={index} className={`flex flex-col sm:table-row bg-white border border-gray-200 sm:border-none rounded-xl sm:rounded-none p-4 sm:p-0 transition-colors group ${review.approved ? 'sm:bg-green-50/30' : 'sm:hover:bg-gray-50'}`}>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Customer</span>
                      <div className="text-right sm:text-left">
                        <div className="font-semibold text-gray-900">{review.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{review.location}</div>
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Product</span>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MessageSquare className="w-4 h-4 text-gray-400" />
                        {review.product}
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Rating</span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                        ))}
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex flex-col sm:table-cell items-start py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase mb-1">Review</span>
                      <p className="text-sm text-gray-600 line-clamp-2 max-w-md w-full whitespace-normal">{review.text}</p>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Status</span>
                      {review.approved ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                          Approved
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-200">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center pt-2 sm:pt-4 sm:text-right whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Actions</span>
                      <div className="flex items-center sm:justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        {!review.approved && (
                          <button onClick={() => handleApprove(index)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Approve">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button onClick={() => handleDelete(index)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">No reviews found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
