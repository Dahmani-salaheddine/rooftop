import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


export default function App() {
  return (
    <div className="rooftop-root">
      <header className="hero">
        <div className="overlay">
          <h1 className="title">THE ROOFTOP</h1>
          <p className="subtitle">A luxury rooftop dining experience</p>
          <div className="cta">
            <a className="btn gold" href="/menu">See Menu</a>
            <a className="btn transparent" href="/order">Order Now</a>
          </div>
        </div>
      </header>

      <main className="content">
        <section>
          <h2>Welcome</h2>
          <p>Elegant ambiance • Exquisite cuisine • Breathtaking views</p>
        </section>
  
  </main>
    </div>
  )
}