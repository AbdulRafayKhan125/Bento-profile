import React from 'react'
import Heroleft from './heroleft.jsx/Heroleft'
import Heroright from './heroright/Heroright'

const Hero = () => {
  return (
    <div className='h-[90vh] w-full flex justify-center items-center text-6xl font-bold text-neutral-900'>
        <Heroleft />
        <Heroright />
    </div>
  )
}

export default Hero

