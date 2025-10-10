import React, { createContext, useContext, useState, useEffect } from 'react'

const WishlistContext = createContext()

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(false)

  // Load wishlist from localStorage on component mount
  useEffect(() => {
    loadWishlist()
  }, [])

  const loadWishlist = () => {
    try {
      const savedWishlist = localStorage.getItem('wishlist')
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist))
      }
    } catch (error) {
      console.error('Error loading wishlist:', error)
      setWishlist([])
    }
  }

  const saveWishlist = (wishlistItems) => {
    try {
      localStorage.setItem('wishlist', JSON.stringify(wishlistItems))
      setWishlist(wishlistItems)
    } catch (error) {
      console.error('Error saving wishlist:', error)
    }
  }

  const addToWishlist = async (product) => {
    try {
      setLoading(true)
      const existingItem = wishlist.find(item => item.id === product.id)
      
      if (!existingItem) {
        const updatedWishlist = [...wishlist, product]
        saveWishlist(updatedWishlist)
        return { success: true, message: 'Item added to wishlist successfully' }
      } else {
        return { success: false, message: 'Item is already in wishlist' }
      }
    } catch (error) {
      console.error('Error adding to wishlist:', error)
      return { success: false, message: 'Failed to add item to wishlist' }
    } finally {
      setLoading(false)
    }
  }

  const removeFromWishlist = async (productId) => {
    try {
      setLoading(true)
      const updatedWishlist = wishlist.filter(item => item.id !== productId)
      saveWishlist(updatedWishlist)
      return { success: true, message: 'Item removed from wishlist successfully' }
    } catch (error) {
      console.error('Error removing from wishlist:', error)
      return { success: false, message: 'Failed to remove item from wishlist' }
    } finally {
      setLoading(false)
    }
  }

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId)
  }

  const getWishlistCount = () => {
    return wishlist.length
  }

  const clearWishlist = () => {
    saveWishlist([])
    return { success: true, message: 'Wishlist cleared successfully' }
  }

  const value = {
    wishlist,
    loading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    getWishlistCount,
    clearWishlist,
    loadWishlist
  }

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}