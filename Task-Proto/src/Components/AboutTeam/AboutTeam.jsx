import React from 'react'
import Navbar from '../Navbar/Navbar'
import { NavLink } from 'react-router-dom'

const AboutTeam = () => {
  return (
   <section className='flex flex-col'>
    <article>
        <Navbar />
    </article>
    <article className='h-[90vh] flex  '>
        <div className='self-end'> <img src="src\Assets\gateindia.png" alt="" /> </div>
        <div className='relative -top-30 right-68 w-[30vw] h-[20vh]'> <img src="src\Assets\Group9.png" alt="" /> </div>
        <div className='flex w-[50vw] flex-col'>
            <div className='self-center relative -bottom-35 right-35 w-[35vw] h-[70vh] '> <img src="src\Assets\Group2.png" alt="" /> </div>
            <div className="flex gap-2 flex-col">
                <div className='font-island relative right-35 text-5xl'>Take a closer look at the stories V bring to life.</div>
                <div className=' bg-[#F15D2B] text-white w-[30%] p-[3px] text-center self-start text-2xl rounded-full'>
                <NavLink to='portfolio'> View Portfolio </NavLink>
                </div>
            </div>
            <div>
                <div className='absolute top-[50vh] right-[50vw]'><img src="src/Assets/Arrow1.png" alt="" /></div>
                <div className='font-island absolute top-[80vh] right-[57vw] text-4xl underline  '>Branding Experts</div>
                <div className='absolute top-[16vh] right-[10vw]'><img src="src/Assets/Vector1.png" alt="" /></div>
                <div className='font-island absolute top-[11vh] right-[6vw] text-4xl underline  '>Art Curators</div>
                <div className='absolute top-[20vh] right-[34vw]'><img src="src/Assets/Vector.png" alt="" /></div>
                <div className='font-island absolute top-[14vh] right-[40vw] text-4xl underline  '>Film Makers</div>
            </div>
            
        </div>        
    </article>
   </section>
  )
}

export default AboutTeam