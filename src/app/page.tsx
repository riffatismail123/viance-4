'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import riffat from "../../public/riffat.jpg"

const Page = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleViewProjects = () => {
    console.log('Navigate to projects')
    // Add your projects navigation logic here
  }

  const handleGetInTouch = () => {
    console.log('Get in Touch clicked')
    // Add get in touch logic here
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-lg dark:border-gray-700 dark:bg-gray-900/90">
        <nav className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              className="text-xl font-bold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Riffat Ismail
            </Link>
            <div className="hidden md:flex gap-6">
              <Link 
                href="/" 
                className="rounded-lg px-4 py-2 font-medium text-gray-700 transition-all hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
              >
                Home
              </Link>
             
              <Link 
                href="/about" 
                className="rounded-lg px-4 py-2 font-medium text-gray-700 transition-all hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="rounded-lg px-4 py-2 font-medium text-gray-700 transition-all hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
              >
                Contact
              </Link>
               <Link 
                href="/feedback" 
                className="rounded-lg px-4 py-2 font-medium text-gray-700 transition-all hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
              >
                Feedback
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              onClick={handleGetInTouch}
            >
              Get in Touch
            </button>
            {/* Mobile menu button */}
            <button 
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className="md:hidden flex items-center justify-center p-2"
              onClick={handleMobileMenuToggle}
            >
              <svg 
                className="h-6 w-6 text-gray-700 dark:text-gray-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <title>Menu icon</title>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="sr-only">Open main menu</span>
            </button>
          </div>
        </nav>
        
        {/* Mobile Menu */}
        <div 
          id="mobile-menu" 
          className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden`}
        >
          <div className="space-y-1 bg-white px-2 pb-3 pt-2 dark:bg-gray-900">
            <Link 
              href="/" 
              className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/feedback" 
              className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Feedback
            </Link>
            <Link 
              href="/about" 
              className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="mb-16 flex flex-col items-center justify-center text-center">
          <div className="relative mb-8">
            <div className="absolute -inset-4 rounded-full bg-linear-to-r from-blue-400 to-purple-400 opacity-20 blur-xl"></div>
            <div className="relative overflow-hidden rounded-full border-4 border-white shadow-2xl dark:border-gray-800">
              <Image
                src={riffat}
                width={240}
                height={240}
                alt="Riffat Ismail - Professional portrait"
                className="object-cover transition-transform duration-500 hover:scale-110"
                priority
              />
            </div>
          </div>
          
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              Riffat Ismail
            </span>
          </h1>
          
          <p className="mb-8 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Welcome to my personal portfolio. I'm passionate about creating amazing web experiences 
            and innovative solutions.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              href="/feedback" 
              className="rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3 font-medium text-white transition-all hover:from-blue-700 hover:to-purple-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-label="Share your feedback on my work"
            >
              Share Your Feedback
            </Link>
            <button 
              className="rounded-full border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition-all hover:bg-gray-50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              aria-label="View my projects portfolio"
              onClick={handleViewProjects}
            >
              View Projects
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Projects Completed', value: '50+' },
            { label: 'Happy Clients', value: '10+' },
            { label: 'Years Experience', value: '2+' },
            { label: 'Awards Won', value: '2+' },
          ].map((stat, index) => (
            <div 
              key={index}
              className="rounded-2xl bg-white p-6 shadow-lg transition-transform hover:scale-105 dark:bg-gray-800"
              role="region"
              aria-label={`Statistic: ${stat.value} ${stat.label}`}
            >
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stat.value}</div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Content */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-linear-to-br from-blue-50 to-white p-8 shadow-lg dark:from-gray-800 dark:to-gray-900">
            <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">About Me</h2>
            <p className="mb-6 text-gray-600 dark:text-gray-400">
              With years of experience in web development and design, I specialize in creating 
              modern, responsive, and user-friendly applications that deliver exceptional user experiences.
            </p>
            <Link 
              href="/about" 
              className="inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
              aria-label="Learn more about Riffat Ismail"
            >
              Learn more about me
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
          
          <div className="rounded-2xl bg-linear-to-br from-purple-50 to-white p-8 shadow-lg dark:from-gray-800 dark:to-gray-900">
            <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Quick Feedback</h2>
            <p className="mb-6 text-gray-600 dark:text-gray-400">
              Your feedback is valuable to me. Share your thoughts, suggestions, or just say hello!
            </p>
            <Link 
              href="/feedback" 
              className="inline-flex items-center rounded-lg bg-purple-600 px-6 py-3 font-medium text-white transition-colors hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              aria-label="Go to feedback page to share your thoughts"
            >
              Go to Feedback Page
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-gray-900 dark:text-white">
            What People Say
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div 
                key={item}
                className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800"
                role="article"
                aria-label="Testimonial from satisfied client"
              >
                <div className="mb-4 flex text-yellow-400" aria-label="5 out of 5 stars">
                  <span aria-hidden="true">★★★★★</span>
                  <span className="sr-only">Rated 5 stars</span>
                </div>
                <p className="mb-4 italic text-gray-600 dark:text-gray-400">
                  "Riffat's work is impressive, delivered exactly what we needed on time and meeting our expectations."
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-gray-300" aria-hidden="true"></div>
                  <div className="ml-4">
                    <div className="font-medium text-gray-900 dark:text-white">Asif Langrah</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400"> PAIB</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8 dark:border-gray-700 dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="mb-4 md:mb-0">
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400">Riffat Ismail</div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Building the future of web experiences
              </p>
            </div>
            <nav className="flex gap-6" aria-label="Footer navigation">
              <Link 
                href="/" 
                className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                aria-label="Go to home page"
              >
                Home
              </Link>
              <Link 
                href="/feedback" 
                className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                aria-label="Go to feedback page"
              >
                Feedback
              </Link>
              <Link 
                href="/about" 
                className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                aria-label="Go to about page"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                aria-label="Go to contact page"
              >
                Contact
              </Link>
            </nav>
          </div>
          <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
            © {new Date().getFullYear()} Riffat Ismail. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Page