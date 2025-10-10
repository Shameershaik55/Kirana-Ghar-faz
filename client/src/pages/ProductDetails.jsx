import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useToast } from '../contexts/ToastContext';
import { Star, Truck, ShieldCheck, Package, Share2, Heart, ShoppingCart, Sparkles } from 'lucide-react';
import { productsAPI } from '../services/api';
import sampleProduct from '../assets/images/products/sample-product.jpg';

const ProductDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { showSuccess, showError } = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [comboOffers, setComboOffers] = useState([]);

  useEffect(() => {
    // Scroll to top when product changes
    window.scrollTo(0, 0);
    
    const fetchProduct = async () => {
      try {
        const data = await productsAPI.getProduct(id);
        setProduct({
          ...data,
          images: [
            data.image_url || data.image || sampleProduct,
            sampleProduct,
            sampleProduct,
            sampleProduct
          ],
          specifications: [
            { name: 'Weight', value: '500g' },
            { name: 'Package Type', value: 'Vacuum Sealed' },
            { name: 'Shelf Life', value: '12 months' },
            { name: 'Storage', value: 'Store in a cool, dry place' },
            { name: 'Country of Origin', value: 'India' }
          ],
          features: [
            'Premium Quality',
            'Lab Tested',
            'No Preservatives',
            'Pure & Natural',
            'ISO 22000:2018 Certified'
          ]
        });
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch product details');
        setLoading(false);
      }
    };

    const fetchRelatedProducts = async () => {
      try {
        // Fetch related products (in a real app, this would be based on category or tags)
        const data = await productsAPI.getProducts({ limit: 4 });
        setRelatedProducts(data.products || data);
      } catch (err) {
        console.error('Error fetching related products:', err);
        setRelatedProducts([]);
      }
    };

    const fetchComboOffers = async () => {
      try {
        // Fetch combo offers (in a real app, this would come from an API)
        const offers = [
          {
            id: 1001,
            name: 'Staples Combo Pack',
            description: 'Rice (5kg) + Toor Dal (2kg)',
            price: 850,
            originalPrice: 900,
            image1: sampleProduct,
            image2: sampleProduct
          },
          {
            id: 1002,
            name: 'Cooking Essentials Kit',
            description: 'Sunflower Oil (5L) + Sugar (5kg)',
            price: 750,
            originalPrice: 775,
            image1: sampleProduct,
            image2: sampleProduct
          }
        ];
        setComboOffers(offers);
      } catch (err) {
        console.error('Error fetching combo offers:', err);
        setComboOffers([]);
      }
    };

    fetchProduct();
    fetchRelatedProducts();
    fetchComboOffers();
  }, [id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      const result = await addToCart(product.id, quantity);
      
      if (result.success) {
        showSuccess('Product added to cart successfully! 🛍️');
      } else {
        showError(result.message || 'Failed to add product to cart');
      }
    } catch (error) {
      showError('An error occurred while adding to cart');
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleToggleWishlist = async () => {
    if (!product) return;
    
    try {
      if (isInWishlist(product.id)) {
        const result = await removeFromWishlist(product.id);
        if (result.success) {
          showSuccess('Removed from wishlist');
        } else {
          showError(result.message || 'Failed to remove from wishlist');
        }
      } else {
        const result = await addToWishlist(product);
        if (result.success) {
          showSuccess('Added to wishlist!');
        } else {
          showError(result.message || 'Failed to add to wishlist');
        }
      }
    } catch (error) {
      showError('An error occurred while updating wishlist');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-gray-200 dark:bg-gray-700 h-96 rounded-lg"></div>
                <div className="grid grid-cols-4 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-gray-200 dark:bg-gray-700 h-24 rounded-lg"></div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
                <div className="space-y-2">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark p-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {error || 'Product not found'}
          </h2>
          <Link
            to="/products"
            className="inline-flex items-center text-primary hover:text-primary/90"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  // Related Product Card Component
  const RelatedProductCard = ({ product }) => (
    <div className="group relative">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800">
          <img
            src={product.image_url || product.image || sampleProduct}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="mt-4">
        <h3 className="text-base font-medium text-gray-800 dark:text-gray-100">
          <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
            <span aria-hidden="true" className="absolute inset-0"></span>
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
        <p className="mt-2 font-bold text-gray-900 dark:text-white">₹{product.price}</p>
      </div>
    </div>
  );

  // Combo Offer Card Component
  const ComboOfferCard = ({ offer }) => (
    <div className="group rounded-xl border border-gray-200 dark:border-gray-700 p-4 transition-all duration-300 hover:shadow-lg hover:border-primary dark:hover:border-primary">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="h-20 w-20 overflow-hidden rounded-md bg-gray-200 dark:bg-gray-800">
            <div className="flex h-full w-full">
              <img 
                src={offer.image1} 
                alt="" 
                className="h-full w-1/2 object-cover"
              />
              <img 
                src={offer.image2} 
                alt="" 
                className="h-full w-1/2 object-cover"
              />
            </div>
          </div>
        </div>
        <div className="flex-1">
          <h4 className="text-base font-bold text-gray-800 dark:text-gray-100">{offer.name}</h4>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{offer.description}</p>
          <p className="mt-2 text-lg font-bold text-green-600">
            ₹{offer.price} 
            <span className="text-sm font-normal text-gray-500 line-through ml-2">₹{offer.originalPrice}</span>
          </p>
        </div>
      </div>
      <button className="mt-4 w-full rounded-md bg-primary/10 py-2.5 px-4 text-sm font-bold text-primary transition-colors hover:bg-primary/20">
        Add Combo to Cart
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark p-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex mb-8 text-sm">
          <Link to="/" className="text-gray-500 dark:text-gray-400 hover:text-primary">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link to="/products" className="text-gray-500 dark:text-gray-400 hover:text-primary">Products</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900 dark:text-white">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 
                    ${selectedImage === index ? 'ring-2 ring-primary' : ''}`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="h-full w-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{product.name}</h1>
              <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">{product.description}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className={`h-5 w-5 ${
                      index < (product.rating || 4)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {product.reviews || '120'} reviews
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary">₹{product.price}</span>
              {product.mrp && (
                <>
                  <span className="text-lg text-gray-500 line-through">₹{product.mrp}</span>
                  <span className="text-sm font-medium text-green-600">
                    {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% off
                  </span>
                </>
              )}
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <ShieldCheck className="h-5 w-5 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">Specifications</h3>
              <div className="grid grid-cols-2 gap-4">
                {product.specifications.map((spec, index) => (
                  <div key={index} className="flex flex-col">
                    <dt className="text-sm text-gray-500 dark:text-gray-400">{spec.name}</dt>
                    <dd className="text-gray-900 dark:text-white">{spec.value}</dd>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="w-32">
                <label htmlFor="quantity" className="sr-only">Quantity</label>
                <input
                  type="number"
                  id="quantity"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2.5 text-gray-900 dark:text-white bg-white dark:bg-zinc-800 focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                onClick={handleAddToCart}
                disabled={isAddingToCart}
                className="flex-1 bg-primary text-white font-semibold py-3 px-6 rounded-lg hover:bg-primary/90 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isAddingToCart ? (
                  'Adding to Cart...'
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </>
                )}
              </button>
              <button 
                onClick={handleToggleWishlist}
                className={`p-3 rounded-lg ${
                  isInWishlist(product.id) 
                    ? 'bg-red-100 dark:bg-red-900/30 text-red-500' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
                aria-label={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
              </button>
              <button className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                <Share2 className="h-5 w-5" />
              </button>
            </div>

            {/* Delivery Info */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
              <div className="flex items-center gap-4">
                <Truck className="h-6 w-6 text-primary" />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Free Delivery</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Orders over ₹500</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Package className="h-6 w-6 text-primary" />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Same Day Dispatch</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Orders before 2 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI-Powered Suggestions */}
        <div className="mt-20">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white font-display">AI-Powered Suggestions</h2>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Powered by AI
            </span>
          </div>
          <div className="mt-8 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-background-dark p-6">
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 font-display">Combo Offers</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Save more with these curated bundles based on your purchase history.</p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {comboOffers.map((offer) => (
                <ComboOfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white font-display">Related Products</h2>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {relatedProducts.map((relatedProduct) => (
              <RelatedProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;