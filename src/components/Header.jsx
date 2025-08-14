import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogoClick = () => {
    navigate('/')
  }

  const handleNavigation = (path) => {
    navigate(path)
    setIsMobileMenuOpen(false) // Close mobile menu after navigation
  }

  return (
    <header className="bg-white shadow-md py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <button 
          onClick={handleLogoClick}
          className="text-2xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200"
        >
          GrantGen
        </button>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          <button onClick={() => handleNavigation('/')} className="text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200">Home</button>
          <button onClick={() => handleNavigation('/about')} className="text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200">About</button>
          <button onClick={() => handleNavigation('/contact')} className="text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200">Contact</button>
        </nav>

        {/* Mobile Menu Icon */}
        <button 
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6 text-gray-700 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Mobile Menu */}
        <div className={`absolute top-full left-0 w-full bg-white shadow-md border-t md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'opacity-100 transform translate-y-0' 
            : 'opacity-0 transform -translate-y-2 pointer-events-none'
        }`}>
          <nav className="px-4 py-4 space-y-3">
            <button onClick={() => handleNavigation('/')} className="block w-full text-left text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200 py-2 hover:bg-orange-50 px-2 rounded">Home</button>
            <button onClick={() => handleNavigation('/about')} className="block w-full text-left text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200 py-2 hover:bg-orange-50 px-2 rounded">About</button>
            <button onClick={() => handleNavigation('/contact')} className="block w-full text-left text-gray-700 hover:text-orange-500 font-medium transition-colors duration-200 py-2 hover:bg-orange-50 px-2 rounded">Contact</button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header