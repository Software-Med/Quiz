import { useState } from 'react'
import Appcont from './Components/App'
import { Routes, Route, BrowserRouter } from 'react-router-dom'


function App() {



  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route 
        path='/'
        element={<Appcont />}
        />  
        </Routes>  
        </BrowserRouter>
      
    </>
  )
}

export default App