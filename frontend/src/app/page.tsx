'use client'
import { useState } from 'react'
import { useAuthStore } from '@/lib/store'
import Dashboard from '@/components/Dashboard'
import LoginForm from '@/components/LoginForm'

export default function Home() {
  const { isAuthenticated } = useAuthStore()
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {isAuthenticated ? <Dashboard /> : <LoginForm />}
    </main>
  )
}