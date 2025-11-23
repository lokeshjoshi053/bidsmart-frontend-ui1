import React from 'react'

const Question = ({ question, answer }:{question:string,answer:string}) => {
  return (
    <div className='text-fontColor2 mb-10'>
      <h2 className='text-lg'>{question}</h2>
      <p className='font-thin mt-1'>{answer}</p>
    </div>
  )
}

export default Question