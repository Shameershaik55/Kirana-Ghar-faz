import React from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { ArrowRight, TrendingUp, Box, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react'
import supermarketAisle from '../assets/images/supermarket-aisle.jpg'

const Home = () => {
  const { products, loading, fetchProducts } = useProducts()
  const [featuredProducts, setFeaturedProducts] = React.useState([])
  const [currentSlide, setCurrentSlide] = React.useState(0)

  // Business Section Component
  const BusinessSection = () => (
    <div className="relative h-[600px] w-full overflow-hidden mb-12">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${supermarketAisle})`,
          filter: 'brightness(0.7)'
        }}
      />
      <div className="relative h-full flex flex-col justify-center items-start px-8 sm:px-16 max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Your Business,<br />
          Powered by Kirana Ghar
        </h1>
        <p className="text-lg sm:text-xl text-gray-100 mb-8 max-w-2xl">
          Transform your retail business with our innovative B2B platform. 
          Get access to a wide range of products, smart inventory management, 
          and real-time market insights.
        </p>
        <Link
          to="/register"
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg 
            text-lg font-semibold transition-colors duration-300 inline-flex items-center gap-2"
        >
          Get Started Now
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  )

  React.useEffect(() => {
    // Fetch featured products (first 8 products for slider)
    const loadFeaturedProducts = async () => {
      try {
        await fetchProducts({ limit: 8, featured: true })
      } catch (error) {
        console.error('Error loading featured products:', error)
        // Set default products if API fails
        setFeaturedProducts([
          {
            id: 1,
            name: "Premium Basmati Rice",
            description: "Long-grain aromatic rice",
            price: 850,
            image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop",
            badge: "Best Seller"
          },
          {
            id: 2,
            name: "Organic Turmeric Powder",
            description: "Pure & natural turmeric",
            price: 250,
            image_url: "https://images.unsplash.com/photo-1615485500834-bc11de9ed889?w=500&h=500&fit=crop",
            badge: "New"
          },
          {
            id: 3,
            name: "Cold Pressed Coconut Oil",
            description: "Virgin coconut oil 1L",
            price: 450,
            image_url: "https://images.unsplash.com/photo-1590477329022-dae1179a86ea?w=500&h=500&fit=crop"
          },
          {
            id: 4,
            name: "Organic Brown Sugar",
            description: "Unrefined brown sugar",
            price: 150,
            image_url: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=500&h=500&fit=crop"
          }
        ])
        // Use static fallback data if API fails (8 products for better slider experience)
        setFeaturedProducts([
          {
            id: 1,
            name: "Fresh Strawberries",
            description: "1kg Pack",
            price: 749,
            image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBGXlUVBboyAGGGONRCJPFBrkv6NtNspsiJbn9mpScDvVy_VpElFBnZGEOHRH-5b-VPsH57cLwEdfjo5iEmI_J8yuOaL63LbCH5aUy79O6ErCh8UlagSq-wxGk_AF1oTV0D5Cmj6HSs7zt0dCNV1jBpJnBnGsYItqxr3jmjrwRRuhVq1j5AS41XsybzD0lcdv29Oio8Qe4I1WUvyCGUYNJPbtZjh-kLUM3TpLLL5-hRRBjAmQTUONfVqbZktlm1iN1bikWltfK2WA",
            badge: "New"
          },
          {
            id: 2,
            name: "Hass Avocado",
            description: "Single",
            price: 125,
            image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDwOzAURvwC-u2PxBJpdE3U2U3WkjI-lIkn94eUGxWudMlrMKyBfEKOGYvW77P46HLQaeExgd443EhxEeW7fU_TQq5NWiJsq6YU-vZSO4tWmdpPKz-AGi8_t416Ncdrb0MDyfjn-MNHoggVgO-dt5__cyKG83fJOiDx1iIYmmc6OhSJHRNgB7tZobKQ-9UoObCPOgt03vKVW57uVjEdnpT6O3guGOs-FZoCdX7VdD9k9wS8S3IvJ1PI5G_ApagKfoN7uOTSUhhtLk"
          },
          {
            id: 3,
            name: "Organic Milk",
            description: "1L Carton",
            price: 265,
            image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBly4wahBn3jhtrqrEE4s1BIpApA8vEuoDx6A2FjzHSKxwghq5lBdgI7I6pxA5tsYKOgoLJjXMuTDjFEYmt-o-l4lD1nTMQnHaxmLLKBrGmIeNzgP0Rr20TpG9x8W0rLe8vAZJND5_DR2d7J53CKMerAZJKepJs28ktiNLe7e9ChTN0i5ZQaeDbHewI7JHQDSaO1N8lICSCwMHITj5YONK2m5lM7pQEeDYhydcnn3EtuK3KWeo0gNBDvzn8VIgSVIrpk6mXxucrRKk",
            badge: "Best Seller"
          },
          {
            id: 4,
            name: "Sourdough Bread",
            description: "Loaf",
            price: 450,
            image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkgFpTe8WKBVIUzSQeQxQVy55C-zDM9QW0IG3aw5mHIx8ujpzaHWbEwqa_Q5Fn4VFxDu20OZmJAcLOvs_fZJEyBynxdJDOFxr9H7uu1DanuqmKNfXjLZDOwW-bedcUdYUud83xsLvY6Ys8TBVViyFpMdGasyqnlV8w-FQFGJagOu7DnLAUvkQ01ftCCtA4r4JFzaqkJrMO6G7jRlteropI3DgkpOBWDd-64o9fJ4Vp3csrzgvQRM4npiXCQeSfaBNf5cu_izQ-ItA"
          },
          {
            id: 5,
            name: "Premium Basmati Rice",
            description: "5kg Pack",
            price: 850,
            image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop",
            badge: "Premium"
          },
          {
            id: 6,
            name: "Fresh Bananas",
            description: "1 Dozen",
            price: 60,
            image_url: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&h=500&fit=crop"
          },
          {
            id: 7,
            name: "Olive Oil",
            description: "500ml Bottle",
            price: 320,
            image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&h=500&fit=crop",
            badge: "Organic"
          },
          {
            id: 8,
            name: "Dark Chocolate",
            description: "100g Bar",
            price: 180,
            image_url: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=500&h=500&fit=crop"
          },
          // Added grocery products
          {
            id: 9,
            name: "Toor Dal",
            description: "High quality Toor Dal 2kg",
            price: 320,
            image_url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=500&fit=crop"
          },
          {
            id: 10,
            name: "Sunflower Oil",
            description: "Refined Sunflower Oil 5L",
            price: 750,
            image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&h=500&fit=crop"
          },
          {
            id: 11,
            name: "Sugar",
            description: "Pure Sugar 5kg",
            price: 250,
            image_url: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=500&h=500&fit=crop"
          },
          {
            id: 12,
            name: "Salt",
            description: "Iodized Salt 1kg",
            price: 30,
            image_url: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=500&h=500&fit=crop"
          },
          {
            id: 13,
            name: "Wheat Flour",
            description: "Whole Wheat Atta 10kg",
            price: 420,
            image_url: "https://images.unsplash.com/photo-1464983953574-0892a716854b?w=500&h=500&fit=crop"
          },
          {
            id: 14,
            name: "Milk",
            description: "Fresh Milk 1L",
            price: 65,
            image_url: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?w=500&h=500&fit=crop"
          },
          {
            id: 15,
            name: "Eggs",
            description: "Farm Fresh Eggs (12 pcs)",
            price: 90,
            image_url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=500&fit=crop"
          }
        ])
      }
    }
    
    loadFeaturedProducts()
  }, [])

  // Use products from API if available, otherwise use featuredProducts state
  const displayProducts = products.length > 0 ? products : featuredProducts

  // Slider functions
  const itemsPerSlide = 4 // Show 4 products at a time
  const totalSlides = Math.ceil(displayProducts.length / itemsPerSlide)
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }
  
  const goToSlide = (slideIndex) => {
    setCurrentSlide(slideIndex)
  }
  
  // Auto-slide functionality with pause on hover
  React.useEffect(() => {
    if (displayProducts.length > itemsPerSlide) {
      const interval = setInterval(nextSlide, 4000) // Auto-slide every 4 seconds
      return () => clearInterval(interval)
    }
  }, [displayProducts.length, totalSlides, currentSlide])

  const NewProductCard = ({ product }) => (
    <Link to={`/product/${product.id}`} className="group relative flex flex-col bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 hover:-translate-y-2 backdrop-blur-sm">
      <div className="relative h-48 bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-800 dark:to-zinc-700 overflow-hidden">
        <img 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
          src={product.image_url || product.image}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        {product.badge && (
          <div className={`absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm border shadow-lg animate-bounce ${
            product.badge === 'New' ? 'bg-orange-500/90 text-white border-orange-400 shadow-orange-500/25' : 
            product.badge === 'Best Seller' ? 'bg-emerald-500/90 text-white border-emerald-400 shadow-emerald-500/25' :
            product.badge === 'Premium' ? 'bg-purple-500/90 text-white border-purple-400 shadow-purple-500/25' :
            'bg-yellow-500/90 text-white border-yellow-400 shadow-yellow-500/25'
          }`}>
            {product.badge}
          </div>
        )}
        <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-white/90 dark:bg-zinc-800/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
            <span className="material-symbols-outlined text-orange-500 text-sm">favorite_border</span>
          </div>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-orange-500 transition-colors duration-300">{product.name}</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{product.description}</p>
        <div className="mt-4 flex-grow flex items-end justify-between">
          <div className="flex flex-col">
            <p className="text-2xl font-extrabold text-orange-500 group-hover:text-orange-600 transition-colors">
              ₹{product.price}
            </p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500">Best Price</p>
          </div>
          <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white h-12 w-12 flex items-center justify-center rounded-xl opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-orange-500/30">
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="absolute inset-0 rounded-xl ring-2 ring-transparent group-hover:ring-orange-200 dark:group-hover:ring-orange-800 transition-all duration-300"></div>
    </Link>
  )

  return (
   <div className="flex flex-col gap-8 sm:gap-12 mt-16 sm:mt-20 px-4 sm:px-0">
      {/* Hero Section */}
      <div className="@container">
        <div className="relative min-h-[500px] sm:min-h-[620px] overflow-hidden flex flex-col justify-between p-6 sm:p-12 bg-gradient-to-t from-orange-900/70 via-orange-900/50 to-transparent">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20" 
            style={{
              backgroundImage: `url(${supermarketAisle})`
            }}
          />
          <div className="relative z-10 flex flex-col gap-4 sm:gap-6 max-w-3xl">
            <h1 className="text-white text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight animate-slide-in" style={{animationDelay: '0.2s'}}>
              Your Business, Powered by Kirana Ghar
            </h1>
            <p className="text-zinc-200 text-base sm:text-lg md:text-2xl animate-slide-in" style={{animationDelay: '0.4s'}}>
              Discover a smarter way to manage your inventory and orders. Access our extensive network of suppliers, get real-time market insights, and streamline your operations with our cutting-edge B2B platform.
            </p>
            <Link 
              to="/products"
              className="group relative inline-flex items-center justify-center gap-3 h-12 sm:h-16 px-6 sm:px-12 
                bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700
                text-white font-bold text-base sm:text-xl tracking-wide rounded-xl
                transform hover:scale-105 hover:shadow-xl hover:shadow-orange-500/25
                transition-all duration-300 ease-out animate-slide-in
                overflow-hidden self-start mb-6 sm:mb-8"
              style={{animationDelay: '0.6s'}}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative flex items-center gap-2">
                Explore Products
                <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 transform group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </div>
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-white animate-slide-in" style={{animationDelay: '0.8s'}}>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 flex items-center gap-3 sm:gap-4 transition-transform transform hover:scale-105 hover:bg-white/20">
              <div className="p-3 sm:p-4 rounded-full bg-orange-500/20">
                <span className="material-symbols-outlined text-orange-500 text-xl sm:text-2xl">local_fire_department</span>
              </div>
              <div>
                <p className="font-semibold text-base sm:text-lg">Trending Near You</p>
                <p className="text-sm sm:text-base text-zinc-300">Fresh Produce Mix</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 flex items-center gap-3 sm:gap-4 transition-transform transform hover:scale-105 hover:bg-white/20">
              <div className="p-3 sm:p-4 rounded-full bg-orange-500/20">
                <span className="material-symbols-outlined text-orange-500 text-xl sm:text-2xl">notification_important</span>
              </div>
              <div>
                <p className="font-semibold text-base sm:text-lg">Items Running Low</p>
                <p className="text-sm sm:text-base text-zinc-300">3 items need reorder</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 flex items-center gap-3 sm:gap-4 transition-transform transform hover:scale-105 hover:bg-white/20">
              <div className="p-3 sm:p-4 rounded-full bg-orange-500/20">
                <span className="material-symbols-outlined text-orange-500 text-xl sm:text-2xl">redeem</span>
              </div>
              <div>
                <p className="font-semibold text-base sm:text-lg">New Deals Available</p>
                <p className="text-sm sm:text-base text-zinc-300">Check out 5 new offers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Now Selling Section with Enhanced Slider */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center px-2 md:px-0">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white">Now Selling</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Discover our most popular products</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-orange-500 hover:underline hover:text-orange-600 transition-colors">View All</Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 px-2 md:px-0">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden animate-pulse">
                <div className="h-32 sm:h-40 bg-zinc-200 dark:bg-zinc-700"></div>
                <div className="p-3 sm:p-4 space-y-2">
                  <div className="h-3 sm:h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-3/4"></div>
                  <div className="h-2 sm:h-3 bg-zinc-200 dark:bg-zinc-700 rounded w-1/2"></div>
                  <div className="h-4 sm:h-6 bg-zinc-200 dark:bg-zinc-700 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 px-2 md:px-0">
            {displayProducts.slice(0, 4).map((product, index) => (
              <Link key={product.id} to={`/product/${product.id}`} className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="h-32 sm:h-40 w-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: `url('${product.image_url || product.image}')` }}>
                  {product.badge && (
                    <span className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold ${product.badge === 'New' ? 'bg-orange-500 text-white' : product.badge === 'Best Seller' ? 'bg-emerald-500 text-white' : 'bg-yellow-500 text-white'}`}>{product.badge}</span>
                  )}
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="font-bold text-base text-gray-800 dark:text-white">{product.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{product.description}</p>
                  <span className="font-bold text-lg text-orange-500">₹{product.price}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Personalized Feed */}
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white px-4">Personalized Feed</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 p-4">
          {/* Top Picks for Your Store Card */}
          <Link 
            to="/top-picks"
            className="flex flex-col justify-between gap-4 p-6 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:shadow-lg hover:border-orange-500/50 transition-all duration-300"
          >
            <div className="flex gap-6">
              <div className="flex-1 space-y-2">
                <p className="text-sm font-medium text-orange-500">Recommended for You</p>
                <p className="text-lg font-bold text-zinc-900 dark:text-white">Top Picks for Your Store</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Based on your past orders and local trends, these products are likely to be a hit with your customers.</p>
              </div>
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-lg bg-cover bg-center flex-shrink-0" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCTbAgIqqYGH6cwHEQ-f_7qckXz3HozKvgdu5mptmDN1j9Ls9v2fnDHcVehGTtCrUttYxx_N7utdmbvBGPTmNxsofl7i3IZPaP_iq5GCAyEs5GcNOvDjP-LKD5jBwvT6-S1OJr28w2phCVLH-1jTwJ4NXlFoMHxWg1l0m4Rx-ZaJ7hZniO54pIvpEBNOrEkfQLEn3rrhucuGWWixZ_oiWUzVKBV6YczP26PZQ-jpiwBEzlFdU9fjwACFsA_9BPH7nCa5kHJduTHklw")'}}></div>
            </div>
            <button className="bg-orange-500/10 dark:bg-orange-500/20 text-orange-500 text-sm font-bold h-10 px-5 rounded-lg w-fit hover:bg-orange-500/20 dark:hover:bg-orange-500/30 transition-all duration-300 hover:scale-105">Shop Now</button>
          </Link>

          {/* Trending in Your Area Card */}
          <Link
            to="/trending"
            className="flex flex-col justify-between gap-4 p-6 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:shadow-lg hover:border-orange-500/50 transition-all duration-300"
          >
            <div className="flex gap-6">
              <div className="flex-1 space-y-2">
                <p className="text-sm font-medium text-orange-500">Local Trend Badge</p>
                <p className="text-lg font-bold text-zinc-900 dark:text-white">Trending in Your Area</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Discover the most popular products in your region, helping you stay ahead of the competition.</p>
              </div>
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-lg bg-cover bg-center flex-shrink-0" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1m_IXrYC2yphNXt4iVS1NX7g3HrEx8EJzv_LoU70q6hISMbC9xKYem1lnQcUzmK0LQMD2E7gHDA0DIS0dqfOXKjmJWnc0aQGZPO4U5gq_WGzWnTR0InnmywfDQuAn41IN4yB3bdV3-tZPYtRpcvpsDaUYST0TSy9TgNhoXVedGANPg8lw1HXaOdqHHF2R5dEVNOR10aMwFlwG4rC8vSP4t-AAeedYCTnvum342TqbIwkpejc44bXTCrgryNb7I976ToNPMfXo9q8")'}}></div>
            </div>
            <button className="bg-orange-500/10 dark:bg-orange-500/20 text-orange-500 text-sm font-bold h-10 px-5 rounded-lg w-fit hover:bg-orange-500/20 dark:hover:bg-orange-500/30 transition-all duration-300 hover:scale-105">View Trends</button>
          </Link>

          {/* Summer Savings Card */}
          <Link 
            to="/seasonal-deals"
            className="flex flex-col justify-between gap-4 p-6 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:shadow-lg hover:border-orange-500/50 transition-all duration-300">
            <div className="flex gap-6">
              <div className="flex-1 space-y-2">
                <p className="text-sm font-medium text-orange-500">Seasonal Deals</p>
                <p className="text-lg font-bold text-zinc-900 dark:text-white">Summer Savings</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Get ready for the summer season with our curated selection of seasonal products and special offers.</p>
              </div>
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-lg bg-cover bg-center flex-shrink-0" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1m_IXrYC2yphNXt4iVS1NX7g3HrEx8EJzv_LoU70q6hISMbC9xKYem1lnQcUzmK0LQMD2E7gHDA0DIS0dqfOXKjmJWnc0aQGZPO4U5gq_WGzWnTR0InnmywfDQuAn41IN4yB3bdV3-tZPYtRpcvpsDaUYST0TSy9TgNhoXVedGANPg8lw1HXaOdqHHF2R5dEVNOR10aMwFlwG4rC8vSP4t-AAeedYCTnvum342TqbIwkpejc44bXTCrgryNb7I976ToNPMfXo9q8")'}}></div>
            </div>
            <button className="bg-orange-500/10 dark:bg-orange-500/20 text-orange-500 text-sm font-bold h-10 px-5 rounded-lg w-fit hover:bg-orange-500/20 dark:hover:bg-orange-500/30 transition-all duration-300 hover:scale-105">View Deals</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home;
