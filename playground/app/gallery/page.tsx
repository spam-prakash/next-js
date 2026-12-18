import React, { Suspense } from 'react'
import Gallery from './Gallery'

const page = async () => {

  return (
    // const url="https://picsum.photos/v2/list?page=2&limit="
    <>
    <main className="flex-1 flex flex-col bg-black items-center">
      <h1 className="text-6xl text-white text-center font-bold">Gallery</h1>
      <Gallery endpoint={'https://picsum.photos/v2/list?page=2&limit=12'}/>
    </main>
    </>
  )
}

export default page