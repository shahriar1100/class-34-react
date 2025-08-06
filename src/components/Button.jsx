import React from 'react'

const Button = ({btnText,className}) => {
  return (
    <button className={`bg-[#5e3bee] rounded-3xl text-white ${className}`}>{btnText}</button>
  )
}

export default Button