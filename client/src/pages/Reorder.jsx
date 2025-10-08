import React, { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'

const Reorder = () => {
  const location = useLocation();
  const passedProduct = location.state?.product;

  // State for product quantities
  const [productQuantities, setProductQuantities] = useState({
    1: 25, // Organic Turmeric Powder
    2: 12  // Premium Saffron Threads
  });

  // State for reorder list
  const [reorderList, setReorderList] = useState([
    {
      id: 1,
      name: "Organic Turmeric Powder",
      sku: "SP-TRMC-500G",
      price: 250.00,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCV9F2Qnhu8Y1wYKmXT9ncslNMtWonDsWl7jYkHegqS9b8IcBEF94xTt36O2IxAd4Wlitj6s-JHoMGoC9gbAaUSUbItDOfu9iX13gILNhaiIEzcEjp9HqbgGF4zxrbYRrHYss5XOSEMOOF9QW_hYPbyQNnD5K7QUaSWo-tdjpTYRjBv2q5nv-gGoPNj3o2sE5hKgKRkD8hKowZ9C6-PKhGOs41luANSkRZxdBFGo4_DFjNpcZrdEK-Pl51VcQmb8mPNYncVushvF0U",
      quantity: 25,
      unit: "units"
    }
  ]);

  // If a product was passed from StockAlerts, add it to the reorder list
  useEffect(() => {
    if (passedProduct && !reorderList.some(item => item.id === passedProduct.id)) {
      const newItem = {
        ...passedProduct,
        quantity: productQuantities[passedProduct.id] || 1
      };
      setReorderList(prev => [...prev, newItem]);
    }
  }, [passedProduct, reorderList, productQuantities]);

  // Function to update product quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity >= 0) {
      setProductQuantities(prev => ({
        ...prev,
        [productId]: newQuantity
      }));
    }
  };

  // Function to add product to reorder list
  const addToOrder = (product) => {
    const productId = product.id;
    const quantity = productQuantities[productId] || 1;
    
    // Check if product is already in reorder list
    const existingItemIndex = reorderList.findIndex(item => item.id === productId);
    
    if (existingItemIndex >= 0) {
      // Update quantity if already in list
      const updatedList = [...reorderList];
      updatedList[existingItemIndex].quantity = quantity;
      setReorderList(updatedList);
    } else {
      // Add new item to list
      const newItem = {
        id: productId,
        name: product.name,
        sku: product.sku,
        price: product.price,
        image: product.image,
        quantity: quantity,
        unit: product.unit || "units"
      };
      setReorderList(prev => [...prev, newItem]);
    }
  };

  // Function to remove item from reorder list
  const removeFromOrder = (itemId) => {
    setReorderList(prev => prev.filter(item => item.id !== itemId));
  };

  // Function to update reorder list item quantity
  const updateReorderItemQuantity = (itemId, newQuantity) => {
    if (newQuantity > 0) {
      setReorderList(prev => 
        prev.map(item => 
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // Calculate totals
  const subtotal = reorderList.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.18; // 18% tax
  const total = subtotal + tax;

  // Sample products data
  const products = [
    {
      id: 1,
      name: "Organic Turmeric Powder",
      sku: "SP-TRMC-500G",
      price: 250.00,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCV9F2Qnhu8Y1wYKmXT9ncslNMtWonDsWl7jYkHegqS9b8IcBEF94xTt36O2IxAd4Wlitj6s-JHoMGoC9gbAaUSUbItDOfu9iX13gILNhaiIEzcEjp9HqbgGF4zxrbYRrHYss5XOSEMOOF9QW_hYPbyQNnD5K7QUaSWo-tdjpTYRjBv2q5nv-gGoPNj3o2sE5hKgKRkD8hKowZ9C6-PKhGOs41luANSkRZxdBFGo4_DFjNpcZrdEK-Pl51VcQmb8mPNYncVushvF0U",
      unit: "units",
      status: "Critical",
      statusClass: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
    },
    {
      id: 2,
      name: "Premium Saffron Threads",
      sku: "SP-SAFF-1G",
      price: 950.00,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByVK2O5EVqSp0b0AkVCTPiAMX2Be_jT1SU84ycvk1hmDEBxAVtjisk8JLJOrTcVrM7HZHFXiDDJGhU7zI2ud48zhJPfk216Wzf0Z8T1_rpXcl8YjkeAraCkXfS4b1XCy3Mz_igk6cZwcbdUqxgXwCRclmlb9D_J5JFlchipD82l50XFd49c-iESLTvPSLkfY3FBG_OuW_45r4csMcq-QbSWDwT8yveO1skhbQBo_sK9iei0Ix9fFeSR2c9IY9sC-WeL4wsbA3dbss",
      unit: "grams",
      status: "Warning",
      statusClass: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reorder Products</h1>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Quickly reorder products that are running low in stock.</p>
          </div>
          <Link to="/stock-alerts" className="text-primary hover:underline flex items-center gap-1">
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Alerts
          </Link>
        </div>
      </div>
      
      <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Low Stock Items</h2>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">filter_list</span>
            <select className="bg-zinc-100 dark:bg-zinc-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 text-sm" title="Filter by category">
              <option>All Categories</option>
              <option>Spices</option>
              <option>Grains</option>
              <option>Oils</option>
            </select>
          </div>
        </div>
        
        <div className="space-y-6">
          {products.map(product => (
            <div key={product.id} className="flex flex-col md:flex-row items-center gap-6 p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors">
              <img alt={product.name} className="w-24 h-24 object-cover rounded-lg" src={product.image} />
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{product.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">SKU: {product.sku}</p>
                <div className="mt-2 flex items-center justify-center md:justify-start gap-2">
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-200">₹{product.price.toFixed(2)}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">per {product.unit}</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">Current Stock</p>
                <div className="flex items-center gap-2">
                  <button 
                    className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-zinc-300 dark:hover:bg-zinc-600"
                    onClick={() => updateQuantity(product.id, productQuantities[product.id] - 1)}
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-medium">{productQuantities[product.id] || 0}</span>
                  <button 
                    className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-zinc-300 dark:hover:bg-zinc-600"
                    onClick={() => updateQuantity(product.id, productQuantities[product.id] + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Alert Status</p>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${product.statusClass}`}>
                  {product.status}
                </div>
              </div>
              <button 
                className="bg-primary text-white font-medium py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap"
                onClick={() => addToOrder(product)}
              >
                Add to Order
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Your Reorder List</h2>
        
        <div className="space-y-4 mb-6">
          {reorderList.length > 0 ? (
            reorderList.map(item => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
                <div className="flex items-center gap-4">
                  <img alt={item.name} className="w-16 h-16 object-cover rounded-lg" src={item.image} />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">{item.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <button 
                        className="w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-zinc-300 dark:hover:bg-zinc-600"
                        onClick={() => updateReorderItemQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button 
                        className="w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-zinc-300 dark:hover:bg-zinc-600"
                        onClick={() => updateReorderItemQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{item.unit}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-bold text-gray-900 dark:text-white">₹{(item.price * item.quantity).toFixed(2)}</p>
                  <button 
                    className="text-red-500 hover:text-red-700"
                    onClick={() => removeFromOrder(item.id)}
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>No items in your reorder list yet. Add items from the Low Stock Items section above.</p>
            </div>
          )}
        </div>
        
        {reorderList.length > 0 && (
          <div className="border-t border-zinc-200 dark:border-zinc-700 pt-6">
            <div className="flex justify-between items-center mb-4">
              <p className="text-gray-600 dark:text-gray-400">Subtotal</p>
              <p className="font-bold text-gray-900 dark:text-white">₹{subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600 dark:text-gray-400">Estimated Tax (18%)</p>
              <p className="font-bold text-gray-900 dark:text-white">₹{tax.toFixed(2)}</p>
            </div>
            <div className="flex justify-between items-center text-lg font-bold mb-8">
              <p className="text-gray-900 dark:text-white">Total</p>
              <p className="text-primary">₹{total.toFixed(2)}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 bg-zinc-200 dark:bg-zinc-700 text-gray-800 dark:text-gray-200 font-medium py-3 px-4 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors">
                Save for Later
              </button>
              <button className="flex-1 bg-primary text-white font-medium py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors">
                Place Order
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Reorder