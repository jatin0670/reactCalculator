import React, { useState } from 'react'
import Btn from './components/Btn'

const App = () => {

  const [num, setNum] = useState("")
  const [first, setFirst] = useState("")
  const [op, setOp] = useState("")

  const changeNum = (value)=>{
    setNum(prev=> prev + value)
  }

  function mathLogic(first,  second, op){
      let f = parseInt(first)
      let s = parseInt(second)

      if(op=="+"){
        return f + s
      }
      if(op=="-"){
        return f-s
      }
      if(op=="*"){
        return f*s
      }
      if(op=="/"){
        return f/s
      }
  }

  const secondVal= ()=>{
    //  setNum("")
     let ans = mathLogic(first, num, op)
     console.log(ans)
     setNum(ans)
  }

  const firstVal = (e)=>{
    setFirst(num)
    setOp(e)
    setNum("")
  }

  const allClear = ()=>{
    setNum("")
    setFirst("")
    setOp("")
  }

  return (
    <div className=' h-screen w-full bg-slate-900 flex items-center justify-center  '>
       <div className=' h-4/5 w-96 bg-sky-950 p-3 flex flex-col justify-around'>
          <div className=' h-20 w-full bg-white text-2xl flex items-center px-3 font-bold'>Nums: {num}</div>
          <div className=' h-4/5 w-full bg-amber-900 p-3 flex flex-wrap gap-2'>
              <Btn fn={changeNum} num="0"/>
              <Btn fn={changeNum} num="1"/>
              <Btn fn={changeNum} num="2"/>
              <Btn fn={changeNum} num="3"/>
              <Btn fn={changeNum} num="4"/>
              <Btn fn={changeNum} num="5"/>
              <Btn fn={changeNum} num="6"/>
              <Btn fn={changeNum} num="7"/>
              <Btn fn={changeNum} num="8"/>
              <Btn fn={changeNum} num="9"/>
              <Btn fn={firstVal} num="+"/>
              <Btn fn={firstVal} num="-"/>
              <Btn fn={firstVal} num="*"/>
              <Btn fn={firstVal} num="/"/>
              <Btn fn={secondVal} num="="/>
              <Btn fn={allClear} num="C"/>
          </div>
       </div>
    </div>
  )
}

export default App
