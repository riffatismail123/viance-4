'use client'

import React from 'react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-lg dark:border-gray-700 dark:bg-gray-900/90">
        <nav className="container mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Riffat Ismail
          </Link>
          <Link href="/" className="text-gray-600 hover:text-blue-600">
            ← Back to Home
          </Link>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
            About Me
          </h1>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Professional Background
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              I am a passionate web developer with expertise in modern web technologies. 
              I create responsive and user-friendly applications, 
              I specialize in delivering exceptional digital experiences.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              My journey in web development started with a curiosity about how websites work, 
              which evolved into a full-fledged career building applications that make a difference.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Skills
              </h3>
              <ul className="space-y-2">
                {['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'].map((skill) => (
                  <li key={skill} className="text-gray-600 dark:text-gray-400">
                    • {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Experience
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Web Developer</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">PAIB • 2025-Present</p>
                </div>
                <div>
                 
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}