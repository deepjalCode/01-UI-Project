import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full flex flex-nowrap overflow-x-auto w-2/3 p-6 gap-10 rounded-4xl'>
      {props.users.map(function(elem,indx){
        console.log(indx);
        return <RightCard imgUrl={elem.imageUrl} key={indx} id={indx+1} tag={elem.tags} />
      })}
    </div>
  )
}

export default RightContent