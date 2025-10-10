import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'
import { useToast } from '../contexts/ToastContext'
import { Heart, ShoppingCart, Star } from 'lucide-react'

const ProductCard = ({ product, onProductClick }) => {
  const { addToCart } = useCart()
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  const { showSuccess, showError } = useToast()
  const [isAdding, setIsAdding] = React.useState(false)

  const handleAddToCart = async (e) => {
    e.stopPropagation()
    setIsAdding(true)
    const result = await addToCart(product.id, 1)
    if (result.success) {
      showSuccess('Product added to cart successfully! 🛍️')
    } else {
      showError(result.message || 'Failed to add product to cart')
    }
    setIsAdding(false)
  }

  const handleToggleWishlist = async (e) => {
    e.stopPropagation()
    e.preventDefault()
    
    try {
      if (isInWishlist(product.id)) {
        const result = await removeFromWishlist(product.id)
        if (result.success) {
          showSuccess('Removed from wishlist')
        } else {
          showError(result.message || 'Failed to remove from wishlist')
        }
      } else {
        const result = await addToWishlist(product)
        if (result.success) {
          showSuccess('Added to wishlist!')
        } else {
          showError(result.message || 'Failed to add to wishlist')
        }
      }
    } catch (error) {
      showError('An error occurred while updating wishlist')
    }
  }

  return (
    <div className="group relative bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      <Link to={`/product/${product.id}`}>
        {/* Product Image with rounded corners */}
        <div className="relative aspect-square w-full overflow-hidden rounded-t-xl">
          <img 
            src={product.image_url || product.image || 'https://images.unsplash.com/photo-1503249023995-51b0f3778ccf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </Link>
      
      {product.badge && (
        <div className="absolute top-2 left-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
          {product.badge}
        </div>
      )}
      
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-base text-zinc-800 dark:text-white mb-1 hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">
            {product.description}
          </p>
        </Link>

        {/* Rating Stars */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              className={`h-4 w-4 ${
                index < (product.rating || 4) 
                  ? "fill-yellow-400 text-yellow-400" 
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-sm text-zinc-500 dark:text-zinc-400 ml-1">
            ({product.reviews || '120'})
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg text-primary">
            ₹{product.price}
          </span>
          
          <div className="flex items-center gap-2">
            {/* Wishlist Button */}
            <button 
              onClick={handleToggleWishlist}
              className={`rounded-full p-2 transition-all duration-300 transform hover:scale-105 ${
                isInWishlist(product.id)
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-500'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-500'
              }`}
              aria-label={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
            </button>
            
            {/* Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-500
                hover:bg-orange-500 hover:text-white dark:hover:bg-orange-500
                rounded-full p-2 transition-all duration-300 transform hover:scale-105
                relative overflow-hidden group disabled:opacity-50"
            >
              <ShoppingCart className="h-4 w-4 relative z-10" />
              {isAdding && (
                <span className="absolute inset-0 flex items-center justify-center bg-orange-500 text-white">
                  ✓
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard