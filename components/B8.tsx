import React from 'react'

export default function B8() {
  return (
    <div className='p-9'>
    <p>1.1  Các phần tử nằm bên trái </p>
    <br />
      <div className="flex justify-start gap-2">
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>01</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>02</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>03</div>
      </div>
      <br />
    <p>1.2 Các phần tử nằm bên phải</p>
    <br />
      <div className="flex justify-end gap-2">
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>01</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>02</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>03</div>
      </div>
      <br />
      <p>1.3 Các phần tử nằm ở giữa</p>
    <br />
      <div className="flex justify-center gap-2">
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>01</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>02</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>03</div>
      </div>
      <br />
      <p>1.4  Các phần tử giãn ra hai bên</p>
    <br />
      <div className="flex justify-between ">
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>01</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>02</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>03</div>
      </div>
      <br />
      <p>1.5 Các phần tử giãn đều 2 bên</p>
    <br />
      <div className="flex justify-around">
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>01</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>02</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>03</div>
      </div>
      <br />
      <p>1.6 Các phần tử giữa đều </p>
    <br />
      <div className="flex justify-evenly">
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>01</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>02</div>
            <div className='w-[50px] h-[50px] rounded-[3px] bg-blue-400 text-white text-center leading-[50px]'>03</div>
      </div>
    </div>
  )
}
