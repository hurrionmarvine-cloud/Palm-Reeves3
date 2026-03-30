import React from 'react'
import './Home.css'

const Home = () => {
  return (
    <div className='mothercon'>
      <div className='section2'>
        <h1 className='firsttext'>The Most Flexible <br /> Worldpress Theme <br />For Real Estate</h1>
        <p className='secondtext'>
          Crafted for versatility Houzez equips freelancers, realtors,<br /> 
          and businesses with innovative tools to create a <br />distinctive online presence. 
        </p>
        <div className='buttoncon'>
          <button className='firstbutt'>Buy houzez</button>
          <button className='secondbutt'>View Demos</button>
        </div>
        <div className='numbcon'>
          <h1 className='fisrtnumb'>54,000+</h1>
          <h1 className='secondnumb'>2,500+</h1>
        </div>
        <div className='prof'>
          <p className='pro1'>Professionals Choose Houzez</p>
          <p className='pro2'>Top-Rated User Reviews</p>
        </div>
      </div>
      <div className='imagecon'>
         <img src="src/66.webp" alt=""className='image' />
        </div>
    </div>
  )
}

export default Home