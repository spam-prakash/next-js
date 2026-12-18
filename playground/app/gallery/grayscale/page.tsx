import React from 'react'
import Gallery from '../Gallery'

const men = () => {
  return (
    <>
    <main className="flex-1 flex flex-col bg-black items-center">
      <h1 className="text-6xl text-white text-center font-bold">Grayscale</h1>
      <Gallery page={20} endpoint={'https://picsum.photos/v2/list?page=2&limit=12&grayscale=10'}/>
    </main>
    </>
  )
}

export default men