import React from 'react'
import Gallery from '../Gallery'

const kid = () => {
  return (
     <>
    <main className="flex-1 flex flex-col bg-black items-center">
      <h1 className="text-6xl text-white text-center font-bold">Blurry</h1>
      <Gallery page={40} endpoint={'https://picsum.photos/v2/list?page=2&limit=12&blur=0'}/>
    </main>
    </>
  )
}

export default kid