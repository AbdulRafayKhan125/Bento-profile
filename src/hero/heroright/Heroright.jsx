import React from 'react'

const Heroright = () => {
  return (
    <div className='h-[90vh] w-[65vw] z-10 items-center justify-between flex flex-col text-6xl font-bold text-neutral-900 g' >
      <div className="hrtop h-[17%] w-[100%] flex justify-between">
        <div className="tleft h-[100%] relative w-[64.5%] flex p-5 flex-col text-[#FFF9FA] justify-center items-center rounded-3xl">
          <h1 className="text-3xl mb-5 uppercase bg-transparent ">I build the whole thing,
            frontend to database</h1>
          {/* <h3 className="text-lg">React, Node.js, Express, MongoDB — I build the whole thing,
            frontend to database.</h3> */}
          <div className="logos flex items-center justify-between w-[80%] h-[50%] bg-transparent">
            <img className="h-16 w-auto" src="./src/assets/react.png" alt="REACT" />
            <img className="h-16 w-auto" src="./src/assets/node.png" alt="NODE" />
            <img className="h-16 w-auto" src="./src/assets/mongo.png" alt="MONGODB" />
            <img className="h-14 w-auto" src="./src/assets/express.png" alt="EXPRESS" />
            </div>
                              <i class="f1 ri-arrow-right-up-line "></i>

        </div>
        <div className="tright h-[100%] w-[33.5%] flex justify-center bg-[#DDDDDD] items-center text-4xl rounded-3xl relative">
          <i class="f2  ri-arrow-left-up-line"></i>
          2+ YEARS <br /> EXPERIENCE
          </div>
      </div>
      <div className="hrm h-[35%] w-[100%] rounded-3xl flex justify-between">
            <div className="hrleft h-[100%] w-[50%] flex justify-between bg-red-500 relative">
                <div className="card h-[70%] w-[26%] bg-white -rotate-20 rounded-2xl absolute x-10 border-"></div>
                <div className="card h-[70%] w-[26%] bg-white rotate-20 rounded-2xl absolute x-10 left-20"> </div>
            </div>
            <div className="hrright h-[100%] w-[50%] flex justify-between bg-blue-500">

            </div>
      </div>
      <div className="hrbtm h-[46%] w-[100%] flex justify-between">
        <div className="bleft h-[100%] w-[49%] flex justify-between rounded-3xl"></div>
        <div className="bright h-[100%] w-[49%] flex justify-between rounded-3xl"></div>

      </div>
    </div>
  )
}

export default Heroright
