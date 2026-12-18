import React from 'react'

const Button = (props) => {
    console.log(props)
  return (
    <div>
        <button className={`${props.className} px-4 py-2 rounded-2xl`}>
            {props.text}
        </button>
    </div>
  )
}

export default Button