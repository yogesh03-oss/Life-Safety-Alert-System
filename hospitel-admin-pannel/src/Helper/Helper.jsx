import React from 'react'
import './Helper.css'
import { helper } from '../assets/assets'


const Helper = () => {


  return (
    <div className='helper'>
      {helper.map((item,index) => (
        <div className='helper-list' key={index}>  
             <h1>{item.name}</h1>
              <p>{item.description}</p>
        </div>
      ))}
    </div>
  )
}

export default Helper
