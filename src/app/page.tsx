import React from 'react'

const HomePage = () => {
  return (
    <div>
      <img
        src="/home.jpg"
        alt="Burka House Home"
        className="w-mid h-64 object-cover"
      />
      <div className="p-6">
        <h1 className="text-6xl font-bold mb-4">Welcome to our Burka House</h1>
        <p className="text-lg">
          Discover our latest collection of elegant burkas, abayas, and modest fashion.
          Combining tradition with contemporary design for the modern woman.
        </p>
      </div>
    </div>
  )
}

export default HomePage
