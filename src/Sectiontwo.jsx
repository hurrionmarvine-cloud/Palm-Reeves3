import React from 'react'
import './Sectiontwo.css'

const Sectiontwo = () => {
  return (
    <div className='fisrtbody'>
      <h1 className='haed1'>Perfect for Web Developers, <br />
           Real Estate Companies or Single 
      </h1>
      <div className='sect1'>
        <div className='sect2'>
           <img src="firstpic.webp" alt=""className='img1' />
           <p>For Web Developers</p>
           <h1>Empower Your Web Development</h1>
           <p>Elementor Based</p>
           <p>Customizable Templates</p>
           <p>Top-notch Support</p>
        </div>
        <div className='level1'>
           <img src="src/pic2.webp" alt=""className='img2' />
           <p>For Real Estate Business</p>
           <h1>Transform Your <br />
             Real Estate Business</h1>
           <p>Tailored Solutions</p>
           <p>CRM & Leads generation</p>
           <p>Professional Templates</p>
        </div>
        <div className='level2'>
          <img src="src/webpic.webp" alt=""className='img3' />
           <p>For Agents and Brokers</p>
           <h1>Streamline Your <br />
             Property Portfolio</h1>
           <p>Automated MLS Updates</p>
           <p>User-Friendly Platform</p>
           <p>Mobile & Connected</p>
        </div>
      </div>
    </div>
  )
}

export default Sectiontwo
