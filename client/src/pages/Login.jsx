import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200">
      <div className="flex min-h-screen w-full items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-lg p-8">
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor"></path>
              </svg>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Kirana Ghar</h1>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Choose Your Login Type</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Welcome! Select your role to get started.</p>
          </div>
          
          <div className="space-y-6">
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-background-light dark:bg-background-dark px-2 text-sm font-medium text-gray-500 dark:text-gray-400">Login</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link to="/retailer-login" className="flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-700 p-4 text-left transition-all duration-300 hover:border-primary hover:bg-primary/5 dark:hover:bg-primary/10">
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <span className="material-symbols-outlined">store</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Retailer</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Access your portal.</p>
                </div>
              </Link>
              
              <Link to="/distributor-login" className="flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-700 p-4 text-left transition-all duration-300 hover:border-primary hover:bg-primary/5 dark:hover:bg-primary/10">
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <span className="material-symbols-outlined">local_shipping</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Distributor</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Manage your network.</p>
                </div>
              </Link>
            </div>
            
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-background-light dark:bg-background-dark px-2 text-sm font-medium text-gray-500 dark:text-gray-400">New User? Register</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link to="/retailer-register" className="flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-700 p-4 text-left transition-all duration-300 hover:border-primary hover:bg-primary/5 dark:hover:bg-primary/10">
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <span className="material-symbols-outlined">person_add</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">As a Retailer</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Join our network.</p>
                </div>
              </Link>
              
              <Link to="/distributor-register" className="flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-700 p-4 text-left transition-all duration-300 hover:border-primary hover:bg-primary/5 dark:hover:bg-primary/10">
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <span className="material-symbols-outlined">group_add</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">As a Distributor</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Become a partner.</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
