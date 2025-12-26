import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  console.log(props)
  return (
    <div className='h-full w-80 shrink-0 overflow-hidden relative bg-amber-400 rounded-4xl'>
      <img className='h-full w-full object-cover' src={props.imgUrl} alt="" />
      <RightCardContent tag={props.tag} id={props.id} color={props.color}/>
    </div>
  )
}

export default RightCard