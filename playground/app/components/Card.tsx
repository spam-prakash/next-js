import React from 'react'
import Image from 'next/image';

const Card = (props) => {
    const data=props.value;
    // console.log(data)
  return (
    <main className="w-50 h-50 bg-white text-black overflow-hidden rounded-2xl">
        <a href={data.url} target='_blank'>
          <Image  src={data.download_url} alt="" className='h-40 w-full object-cover' />
        </a>
        <h1 className='text-xl font-semibold text-center items-center h-10' > {data.author} </h1>
    </main>
  )
}

export default Card