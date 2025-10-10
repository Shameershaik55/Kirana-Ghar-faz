import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useToast } from '../contexts/ToastContext'

const StockAlerts = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showSuccess, showError } = useToast();

  // Function to handle reorder with product data
  const handleReorder = (product) => {
    // Navigate to reorder page with product data in state
    navigate('/reorder', { state: { product } });
  };

  // Function to handle add to cart
  const handleAddToCart = async (product) => {
    try {
      const result = await addToCart(product.id, 1);
      if (result.success) {
        showSuccess(`${product.name} added to cart successfully!`);
      } else {
        showError(result.message || 'Failed to add product to cart');
      }
    } catch (error) {
      showError('An error occurred while adding to cart');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Low Stock Alerts</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Stay ahead of stockouts with AI-powered, personalized alerts for your inventory.</p>
      </div>
      
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-primary flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined"> crisis_alert </span>
            Urgent Alerts
          </h2>
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-primary/50 flex flex-col md:flex-row items-center gap-6">
              <img alt="Organic Turmeric Powder" className="w-full md:w-48 h-32 object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV9F2Qnhu8Y1wYKmXT9ncslNMtWonDsWl7jYkHegqS9b8IcBEF94xTt36O2IxAd4Wlitj6s-JHoMGoC9gbAaUSUbItDOfu9iX13gILNhaiIEzcEjp9HqbgGF4zxrbYRrHYss5XOSEMOOF9QW_hYPbyQNnD5K7QUaSWo-tdjpTYRjBv2q5nv-gGoPNj3o2sE5hKgKRkD8hKowZ9C6-PKhGOs41luANSkRZxdBFGo4_DFjNpcZrdEK-Pl51VcQmb8mPNYncVushvF0U"/>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Organic Turmeric Powder</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">SKU: SP-TRMC-500G</p>
                <div className="mt-4 flex items-baseline gap-2">
                  <p className="text-xl font-bold text-gray-800 dark:text-gray-200">₹250.00</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">per unit</p>
                </div>
                <div className="mt-3 p-3 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary"> warning </span>
                  <div>
                    <p className="font-semibold text-primary">You will run out in 2 days</p>
                    <p className="text-sm text-primary/80">Current Stock: <span className="font-bold">25 units</span></p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3 self-center md:self-end">
                <button 
                  onClick={() => handleReorder({
                    id: 1,
                    name: "Organic Turmeric Powder",
                    sku: "SP-TRMC-500G",
                    price: 250.00,
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCV9F2Qnhu8Y1wYKmXT9ncslNMtWonDsWl7jYkHegqS9b8IcBEF94xTt36O2IxAd4Wlitj6s-JHoMGoC9gbAaUSUbItDOfu9iX13gILNhaiIEzcEjp9HqbgGF4zxrbYRrHYss5XOSEMOOF9QW_hYPbyQNnD5K7QUaSWo-tdjpTYRjBv2q5nv-gGoPNj3o2sE5hKgKRkD8hKowZ9C6-PKhGOs41luANSkRZxdBFGo4_DFjNpcZrdEK-Pl51VcQmb8mPNYncVushvF0U",
                    unit: "units"
                  })}
                  className="bg-primary text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined"> shopping_cart </span> Reorder Now
                </button>
                <button 
                  onClick={() => handleAddToCart({
                    id: 1,
                    name: "Organic Turmeric Powder",
                    sku: "SP-TRMC-500G",
                    price: 250.00
                  })}
                  className="bg-zinc-200 dark:bg-zinc-700 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            
            <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-primary/50 flex flex-col md:flex-row items-center gap-6">
              <img alt="Premium Saffron Threads" className="w-full md:w-48 h-32 object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByVK2O5EVqSp0b0AkVCTPiAMX2Be_jT1SU84ycvk1hmDEBxAVtjisk8JLJOrTcVrM7HZHFXiDDJGhU7zI2ud48zhJPfk216Wzf0Z8T1_rpXcl8YjkeAraCkXfS4b1XCy3Mz_igk6cZwcbdUqxgXwCRclmlb9D_J5JFlchipD82l50XFd49c-iESLTvPSLkfY3FBG_OuW_45r4csMcq-QbSWDwT8yveO1skhbQBo_sK9iei0Ix9fFeSR2c9IY9sC-WeL4wsbA3dbss"/>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Premium Saffron Threads</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">SKU: SP-SAFF-1G</p>
                <div className="mt-4 flex items-baseline gap-2">
                  <p className="text-xl font-bold text-gray-800 dark:text-gray-200">₹950.00</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">per gram</p>
                </div>
                <div className="mt-3 p-3 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary"> warning </span>
                  <div>
                    <p className="font-semibold text-primary">You will run out in 4 days</p>
                    <p className="text-sm text-primary/80">Current Stock: <span className="font-bold">12 units</span></p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3 self-center md:self-end">
                <button 
                  onClick={() => handleReorder({
                    id: 2,
                    name: "Premium Saffron Threads",
                    sku: "SP-SAFF-1G",
                    price: 950.00,
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByVK2O5EVqSp0b0AkVCTPiAMX2Be_jT1SU84ycvk1hmDEBxAVtjisk8JLJOrTcVrM7HZHFXiDDJGhU7zI2ud48zhJPfk216Wzf0Z8T1_rpXcl8YjkeAraCkXfS4b1XCy3Mz_igk6cZwcbdUqxgXwCRclmlb9D_J5JFlchipD82l50XFd49c-iESLTvPSLkfY3FBG_OuW_45r4csMcq-QbSWDwT8yveO1skhbQBo_sK9iei0Ix9fFeSR2c9IY9sC-WeL4wsbA3dbss",
                    unit: "grams"
                  })}
                  className="bg-primary text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined"> shopping_cart </span> Reorder Now
                </button>
                <button 
                  onClick={() => handleAddToCart({
                    id: 2,
                    name: "Premium Saffron Threads",
                    sku: "SP-SAFF-1G",
                    price: 950.00
                  })}
                  className="bg-zinc-200 dark:bg-zinc-700 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined"> hourglass_top </span>
            Upcoming Low Stock
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 flex flex-col gap-4">
              <img alt="Himalayan Pink Salt" className="w-full h-32 object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyUPf7itCwRMc_uZHY_1NBKDOrPuSlEqJPq_8XCRUizKDc7lvVfwyFIesjlW8-Y5VXt_eIR1JQ1h3sm600GuzWrFN1KqIXNht6zeo51p9Cr3dSj5-GFsCpNZ6LKPBGKaH9HnhkEaxHHPsVAubYI-_7CTHpf58-fNEvqLSkGBlKBeOggtlo0xtgojay0ripwYHcNxoAc5nwuAVDla2I5h65Np_K4-KLIsWI7VbWcjOtav2vGwwo21qM-e13S15MUQwezR42_1BZmNk"/>
              <div className="flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Himalayan Pink Salt</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-200">₹120.00</p>
                </div>
                <div className="mt-3 p-2 rounded-lg bg-yellow-500/10 dark:bg-yellow-400/20 text-yellow-700 dark:text-yellow-300 flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-sm"> inventory_2 </span>
                  <span>Stock: <span className="font-bold">30 units</span> (Est. 7 days left)</span>
                </div>
                <button 
                  onClick={() => handleAddToCart({
                    id: 3,
                    name: "Himalayan Pink Salt",
                    price: 120.00
                  })}
                  className="mt-4 w-full bg-zinc-200 dark:bg-zinc-700 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            
            <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 flex flex-col gap-4">
              <img alt="Organic Chia Seeds" className="w-full h-32 object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu6o9aRpSQnf1ziDMxN2GAsGUCtu5e1tcv3Phqd1VO55LmPWLphQK8rSV5fkmJGIU9FyT9JxPfCHIIlLhBJlMG83BgsM--3MvQhvF_nN9qw7c29zHuGkzCz_qa4wWsahY8oKW_GanQqahNCN4M8kSZ4vLfrmD9qUr2KFDu0A2bm-tX_bD_VkyYXmDrv09NUGyXuj89dySqj8tcVvOI0KKslstR8Ti-8OTpAlgaBA9P9oi3_CoxUZe8temlQXmQyc9dhSeM4GOgUTs"/>
              <div className="flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Organic Chia Seeds</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-200">₹350.00</p>
                </div>
                <div className="mt-3 p-2 rounded-lg bg-yellow-500/10 dark:bg-yellow-400/20 text-yellow-700 dark:text-yellow-300 flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-sm"> inventory_2 </span>
                  <span>Stock: <span className="font-bold">50 units</span> (Est. 10 days left)</span>
                </div>
                <button 
                  onClick={() => handleAddToCart({
                    id: 4,
                    name: "Organic Chia Seeds",
                    price: 350.00
                  })}
                  className="mt-4 w-full bg-zinc-200 dark:bg-zinc-700 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
            
            <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 flex flex-col gap-4">
              <img alt="Cold-Pressed Coconut Oil" className="w-full h-32 object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6PJYVInXGG_9oj_LwaWWrt_vqRKnFUR8KDx2l5vVAITz65YXCQLuBax_L6Hv9iEPJbKHqknDS9Kh2OGwqhVUWLMqOq_z3ZNCbcV-q9mJxex6oboIQoC2DPXqA8O2qiMfd-wYEWtX0fzcDQHZN4Rubzr-ypuO2ZnPHVSmsYUKOE7J2u7UFXqfH3okjZT-KlDL-C-wWJc3NHsw-EWDfCnUf-mCIATriHiSlaRuviUYBsKdmbBzvEz63CSI56BIIrNrQ4uA45VbrnUM"/>
              <div className="flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Cold-Pressed Coconut Oil</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-200">₹420.00</p>
                </div>
                <div className="mt-3 p-2 rounded-lg bg-yellow-500/10 dark:bg-yellow-400/20 text-yellow-700 dark:text-yellow-300 flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-sm"> inventory_2 </span>
                  <span>Stock: <span className="font-bold">40 units</span> (Est. 14 days left)</span>
                </div>
                <button 
                  onClick={() => handleAddToCart({
                    id: 5,
                    name: "Cold-Pressed Coconut Oil",
                    price: 420.00
                  })}
                  className="mt-4 w-full bg-zinc-200 dark:bg-zinc-700 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default StockAlerts