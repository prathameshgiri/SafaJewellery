import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search, EyeOff, CheckCircle2, X } from "lucide-react";
import { products as localProducts, Product } from "../../../shared/data";
import { supabase } from "../../lib/supabase";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    inStock: true
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      if (import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY) {
        const { data, error } = await supabase.from('products').select('*');
        if (error) throw error;
        if (data && data.length > 0) {
          const mappedData = data.map((item: any) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            original: item.price * 1.2,
            image: item.images && item.images.length > 0 ? item.images[0] : "https://via.placeholder.com/400",
            category: item.category,
            rating: 5.0,
            reviews: 0,
            inStock: item.stock > 0
          }));
          setProducts(mappedData);
          return;
        }
      }
      setProducts(localProducts.map(p => ({ ...p, inStock: true })));
    } catch (error) {
      console.error("Failed to fetch products:", error);
      setProducts(localProducts.map(p => ({ ...p, inStock: true })));
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        image: product.image,
        inStock: product.inStock !== false
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: "", category: "", price: "", image: "", inStock: true });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProduct) {
      // Update
      setProducts(products.map(p => p.id === editingProduct.id ? {
        ...p,
        name: formData.name,
        category: formData.category,
        price: Number(formData.price),
        image: formData.image || "https://via.placeholder.com/400",
        inStock: formData.inStock
      } : p));
    } else {
      // Create
      const newProduct: Product = {
        id: Date.now(), // Generate a unique ID for mock
        name: formData.name,
        category: formData.category,
        price: Number(formData.price),
        original: Number(formData.price) * 1.2,
        image: formData.image || "https://via.placeholder.com/400",
        rating: 5.0,
        reviews: 0,
        inStock: formData.inStock
      };
      setProducts([newProduct, ...products]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const toggleStock = (id: number) => {
    setProducts(products.map(p => p.id === id ? { ...p, inStock: !p.inStock } : p));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 flex flex-col h-full relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products Management</h1>
          <p className="text-sm text-gray-500">Manage your store's inventory and items</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none shadow-sm"
            />
          </div>
          <button onClick={() => handleOpenModal()} className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm shrink-0">
            <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Add Product</span>
          </button>
        </div>
      </div>

      <div className="bg-transparent sm:bg-white sm:border sm:border-gray-200 rounded-xl sm:shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto sm:overflow-visible">
          <table className="w-full text-left border-collapse">
            <thead className="hidden sm:table-header-group">
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-[100px]">Image</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Product Name</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Category</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Price</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="flex flex-col gap-4 sm:table-row-group sm:gap-0 divide-y-0 sm:divide-y sm:divide-gray-200">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Loading products...</td></tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="flex flex-col sm:table-row bg-white border border-gray-200 sm:border-none rounded-xl sm:rounded-none p-4 sm:p-0 sm:hover:bg-gray-50 transition-colors group">
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Image</span>
                      <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden border border-gray-200">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Product Name</span>
                      <div className="text-right sm:text-left">
                        <div className="font-semibold text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">ID: {product.id}</div>
                      </div>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Category</span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                        {product.category}
                      </span>
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 font-medium text-gray-900 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Price</span>
                      ₹{product.price.toLocaleString()}
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center py-2 border-b sm:border-none border-gray-100 whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Status</span>
                      {product.inStock ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                          <CheckCircle2 className="w-3 h-3" /> Available
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                          <EyeOff className="w-3 h-3" /> Out of Stock
                        </span>
                      )}
                    </td>
                    <td className="sm:px-6 sm:py-4 flex justify-between sm:table-cell items-center pt-2 sm:pt-4 sm:text-right whitespace-nowrap">
                      <span className="sm:hidden font-semibold text-xs text-gray-500 uppercase">Actions</span>
                      <div className="flex items-center sm:justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleOpenModal(product)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => toggleStock(product.id)} className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors" title={product.inStock ? "Mark Out of Stock" : "Mark Available"}>
                          {product.inStock ? <EyeOff className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                        </button>
                        <button onClick={() => handleDelete(product.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">No products found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h3>
              <button onClick={handleCloseModal} className="text-gray-400 hover:bg-gray-100 p-2 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                  placeholder="E.g. Gold Rani Haar"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input 
                    type="text" 
                    required
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                    placeholder="E.g. Necklaces"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                  <input 
                    type="number" 
                    required
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                    placeholder="E.g. 45000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input 
                  type="url" 
                  value={formData.image}
                  onChange={e => setFormData({...formData, image: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="inStock"
                  checked={formData.inStock}
                  onChange={e => setFormData({...formData, inStock: e.target.checked})}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="inStock" className="text-sm font-medium text-gray-700 cursor-pointer">
                  Product is currently in stock
                </label>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  {editingProduct ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
