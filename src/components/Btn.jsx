import React from 'react'

const Btn = (props) => {
  return (
    <div onClick={()=>{props.fn(props.num)}} className=' bg-indigo-950 w-18 h-18 flex items-center justify-center text-white text-3xl cursor-pointer active:scale-95 '>
      {props.num}
    </div>
  )
}

export default Btn
