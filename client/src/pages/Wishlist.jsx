import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { Heart, ShoppingCart, X } from 'lucide-react';
import sampleProduct from '../assets/images/products/sample-product.jpg';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showSuccess, showError } = useToast();

  const handleRemoveFromWishlist = async (productId) => {
    try {
      const result = await removeFromWishlist(productId);
      if (result.success) {
        showSuccess('Item removed from wishlist!');
      } else {
        showError(result.message || 'Failed to remove item from wishlist');
      }
    } catch (error) {
      showError('An error occurred while removing item from wishlist');
    }
  };

  const handleAddToCart = async (product) => {
    try {
      const result = await addToCart(product.id, 1);
      
      if (result.success) {
        showSuccess('Product added to cart successfully! 🛍️');
        // Optionally remove from wishlist after adding to cart
        // await removeFromWishlist(product.id);
      } else {
        showError(result.message || 'Failed to add product to cart');
      }
    } catch (error) {
      showError('An error occurred while adding to cart');
    }
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="mx-auto h-24 w-24 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-6">
              <Heart className="h-12 w-12 text-orange-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">Start adding products you love to your wishlist</p>
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Wishlist</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} in your wishlist
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div key={product.id} className="group relative bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative">
                <Link to={`/product/${product.id}`}>
                  {/* Product Image with rounded corners */}
                  <div className="relative aspect-square w-full overflow-hidden rounded-t-xl">
                    <img 
                      src={product.image_url || product.image || sampleProduct} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </Link>
                
                <button
                  onClick={() => handleRemoveFromWishlist(product.id)}
                  className="absolute top-2 right-2 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm text-zinc-600 dark:text-zinc-300 hover:text-red-500 dark:hover:text-red-400 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105"
                  aria-label="Remove from wishlist"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="p-4">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-bold text-base text-zinc-800 dark:text-white mb-1 hover:text-primary transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2 line-clamp-2">
                    {product.description}
                  </p>
                </Link>
                
                <div className="flex items-center justify-between mt-3">
                  <span className="font-bold text-lg text-primary">₹{product.price}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-500
                        hover:bg-orange-500 hover:text-white dark:hover:bg-orange-500
                        rounded-full p-2 transition-all duration-300 transform hover:scale-105
                        relative overflow-hidden group"
                      aria-label="Add to cart"
                    >
                      <ShoppingCart className="h-4 w-4 relative z-10" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;