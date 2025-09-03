import React from 'react'

export default function B5() {
  return (
    <div className='bg-blue-200 p-4 m-4 rounded-2xl w-[435px]'>
        <div className="relative w-[400px] h-[200px] bg-blue-300 rounded-2xl p-8">
                <p className='text-blue-900 text-2xl'>Relative parent</p>
            <button className='absolute bottom-0 left-0 bg-blue-600 w-[120px] h-[50px] text-white rounded-2xl'>Absolute child </button>
        </div>
    </div>
  )
}
