import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home/Home'
import Complian from './complian/complian'
import Location from './Location/location'


export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const App = () => {
  return (
    <div>
        <Routes >
            <Route path='/' element={<Home />} />
            <Route path='/report' element={<Complian />} />
            <Route path='/location' element={<Location />} />
            <Route path='/location/:id' element={<Location />} />
        </Routes>
    </div>
  )
}

export default App
