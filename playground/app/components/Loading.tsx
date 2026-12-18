import React from 'react'

const Loading = () => {
  return (
    <main className="fixed inset-0 flex justify-center items-center">
      <div className="w-20 h-20 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
    </main>
  )
}

export default Loading
