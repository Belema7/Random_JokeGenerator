import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RandomJokeGenerator from './RandomJokeGenerator/RandomJokeGenerator'

function App() {

  return (
    <div className="app">
      <RandomJokeGenerator />
    </div>
  )
}

export default App
