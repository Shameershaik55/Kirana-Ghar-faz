import React from 'react';
import { X, ShoppingCart, Star, ExternalLink } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { productsAPI } from '../services/api';

const ProductModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = React.useState(false);
  const [relatedProducts, setRelatedProducts] = React.useState([]);
  const [loadingRelated, setLoadingRelated] = React.useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    const result = await addToCart(product.id, 1);
    if (result.success) {
      console.log('Added to cart:', product.name);
    }
    setIsAdding(false);
  };

  // Fetch related products when modal opens
  React.useEffect(() => {
    if (isOpen && product) {
      fetchRelatedProducts();
    }
  }, [isOpen, product]);

  const fetchRelatedProducts = async () => {
    if (!product?.categoryId) return;
    
    setLoadingRelated(true);
    try {
      const related = await productsAPI.getRelatedProducts(product.categoryId, product.id, 4);
      setRelatedProducts(related);
    } catch (error) {
      console.error('Error fetching related products:', error);
      setRelatedProducts([]);
    } finally {
      setLoadingRelated(false);
    }
  };

  const handleRelatedProductClick = (relatedProduct) => {
    // You can implement navigation to the related product or open it in a new modal
    console.log('Related product clicked:', relatedProduct);
    // For now, we'll just close the current modal
    onClose();
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white dark:bg-zinc-900 rounded-2xl max-w-6xl w-11/12 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full z-10"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Image */}
          <div className="aspect-square w-full rounded-lg overflow-hidden">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold mb-2 dark:text-white">{product.name}</h2>
            
            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-1 mb-4">
                <Star className="h-5 w-5 fill-yellow-400 stroke-yellow-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {product.rating} {product.reviewCount && `(${product.reviewCount} reviews)`}
                </span>
              </div>
            )}

            {/* Price */}
            <div className="mb-4">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                ₹{product.price}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                per {product.unit}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {product.description}
            </p>

            {/* Stock Status */}
            {product.stockQuantity > 0 ? (
              <p className="text-green-600 dark:text-green-400 mb-4">
                In Stock ({product.stockQuantity} available)
              </p>
            ) : (
              <p className="text-red-600 dark:text-red-400 mb-4">Out of Stock</p>
            )}

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 dark:bg-zinc-800 rounded-full text-sm text-gray-600 dark:text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding || !product.stockQuantity}
              className={`mt-auto flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg font-medium ${
                isAdding || !product.stockQuantity
                  ? 'bg-gray-200 dark:bg-zinc-800 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <ShoppingCart className="h-5 w-5" />
              {isAdding ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
          </div>

          {/* Related Products Section */}
          {relatedProducts.length > 0 && (
            <div className="border-t border-gray-200 dark:border-zinc-700 pt-6">
              <h3 className="text-xl font-bold mb-4 dark:text-white">Related Products</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedProducts.map((relatedProduct) => (
                  <div
                    key={relatedProduct.id}
                    onClick={() => handleRelatedProductClick(relatedProduct)}
                    className="group cursor-pointer bg-gray-50 dark:bg-zinc-800 rounded-lg p-3 hover:shadow-md transition-all duration-300 hover:scale-105"
                  >
                    <div className="aspect-square w-full rounded-md overflow-hidden mb-2">
                      <img
                        src={relatedProduct.image_url}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="font-medium text-sm text-gray-900 dark:text-white mb-1 line-clamp-2">
                      {relatedProduct.name}
                    </h4>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        ₹{relatedProduct.price}
                      </span>
                      <ExternalLink className="h-3 w-3 text-gray-400 group-hover:text-blue-500 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Loading state for related products */}
          {loadingRelated && (
            <div className="border-t border-gray-200 dark:border-zinc-700 pt-6">
              <h3 className="text-xl font-bold mb-4 dark:text-white">Related Products</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...Array(4)].map((_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="aspect-square w-full bg-gray-200 dark:bg-zinc-700 rounded-md mb-2"></div>
                    <div className="h-4 bg-gray-200 dark:bg-zinc-700 rounded mb-1"></div>
                    <div className="h-3 bg-gray-200 dark:bg-zinc-700 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductModal;