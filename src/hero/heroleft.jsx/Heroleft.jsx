import React from 'react'

const Heroleft = () => {
  return (
    <div className='h-[90vh] w-[25vw] flex flex-col z-10 items-center justify-between text-6xl font-bold text-neutral-900 ' >
        <div className="hlt h-[69%] w-[90%] overflow-hidden relative">
          {/* <h1 className='eyebrow mt-5 px-2 '>AVAILABLE FOR WORK </h1> */}
          <h1 className='headline px-2 mt-5 py-3'>MERN STACK DEVELOPER</h1>
          <p className='p px-5'>Rafay — building fast, full-stack web apps and AI-powered tools
from Rawalpindi/Islamabad. 2+ years turning ideas into working products.</p>
          <span className="text-[7vw] absolute top-80 left-1.5 "> CODER</span>
          <i class="a ri-arrow-right-up-line "></i>
          <img src="./src/assets/pic.png" className='rounded-3xl transparent relative bottom-32.5 left-24' alt="" />
        </div>
        <div className="hld relative h-[29%] w-[90%] ">
          <i class="f  ri-arrow-left-up-line"></i>
          <h1 className="ss mt-28 ml-5">SKILLS & <br />STACK</h1>        </div>
    </div>
  )
}

export default Heroleft
