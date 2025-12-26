import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute h-full w-full top-0 left-0 p-8 flex flex-col justify-between '>
        <h2 className='bg-gray-100 rounded-full h-11 w-11 flex justify-center items-center text-xl font-bold'>{props.id}</h2>
        <div>
          <p className='text-xl leading-relaxed text-gray-100 mb-14'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro similique minima explicabo labore dolores quam!</p>
          <div className='flex justify-between'>
            <button style={{backgroundColor:props.color}} className=' text-gray-100 outline-0 font-medium px-8 py-3 rounded-full'>{props.tag}</button>
            <button style={{backgroundColor:props.color}} className=' text-white font-medium px-4 py-3 rounded-full'><i className="ri-arrow-right-line"></i></button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent