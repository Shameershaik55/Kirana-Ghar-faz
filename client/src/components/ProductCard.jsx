import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { Heart, ShoppingCart, Star } from 'lucide-react'

const ProductCard = ({ product, onProductClick }) => {
  const { addToCart } = useCart()
  const [isAdding, setIsAdding] = React.useState(false)

  const handleAddToCart = async (e) => {
    e.stopPropagation()
    setIsAdding(true)
    const result = await addToCart(product.id, 1)
    if (result.success) {
      // You could show a toast notification here
      console.log('Added to cart:', product.name)
    }
    setIsAdding(false)
  }

  return (
    <div className="group relative bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      <div 
        onClick={() => onProductClick(product)} 
        className="cursor-pointer"
      >
        <div className="aspect-square w-full bg-center bg-no-repeat bg-cover" 
             style={{ backgroundImage: `url(${product.image_url})` }}>
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
        </div>
      </div>
      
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
              className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 
                rounded-full p-2 hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-500 
                transition-all duration-300 transform hover:scale-105"
            >
              <Heart className="h-4 w-4" />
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
              <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              </span>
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
