import React from 'react'

const Heroright = () => {
  return (
    <div className='h-[90vh] w-[65vw] z-10 items-center justify-between flex flex-col text-6xl font-bold text-neutral-900 g' >
        <div className="hrtop h-[17%] w-[100%] flex justify-between">
            <div className="tleft h-[100%] w-[64.5%] flex justify-between rounded-3xl"></div>
            <div className="tright h-[100%] w-[33.5%] flex justify-between rounded-3xl"></div>
        </div>
        <div className="hrm h-[35%] w-[100%] rounded-3xl flex justify-between"></div>
        <div className="hrbtm h-[46%] w-[100%] flex justify-between">
             <div className="bleft h-[100%] w-[49%] flex justify-between rounded-3xl"></div>
            <div className="bright h-[100%] w-[49%] flex justify-between rounded-3xl"></div>
      
        </div>
    </div>
  )
}

export default Heroright
