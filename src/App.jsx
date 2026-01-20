import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import GetPage from './Page/GetPage'

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/getpage' element={<GetPage />}/>
    </Routes>
    </>
  )
}

export default App

