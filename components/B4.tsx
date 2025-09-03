import React, { useState } from 'react'

export default function B4() {
  const [change, setChange] = useState(false);

  const handleChange = () => {
    setChange(!change);
  }
  return (
    <div className='m-9'>
      <button onClick={handleChange} className={`px-4 py-2 rounded-lg text-white transition-colors duration-300 ${change ? "bg-[#0ea5e9]" : "bg-[#0369a1]"}`}>
        {change ? " Đức Đẹp trai " : " Trang ăn cứt "}
      </button>
    </div>
  )
}
