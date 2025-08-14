import React from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate('/proposal')
  }

  return (
    <section id="hero" className="text-center py-20 px-4 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-6">
          Secure More Grants with AI-Powered Proposals
        </h2>
        <p className="text-gray-700 text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
          GrantGen helps you craft tailored, persuasive proposals in seconds saving you time and increasing your chances of funding success.
        </p>
        <button
          onClick={handleGetStarted}
          className="inline-block bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg"
        >
          Get Started Now
        </button>
      </div>
    </section>
  )
}

export default Hero