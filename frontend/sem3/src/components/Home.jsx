import React from 'react'
import hero from "../assets/hero.png"
import highway from "../assets/highway.jpg"
const Home = () => {
  return (
    <div>
      <h2>Welcome to the Home Page</h2>
      <p>Hello this is abes engineering college 
        situated on nh9 
      </p>
      <img src={highway} alt="Highway" />
      <img src={hero} alt="Hero" />
    </div>
  )
}

export default Home
