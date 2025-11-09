import React, { useEffect, useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import { Outlet } from 'react-router-dom'

const App = () => {

  return (
    <div className=" h-screen w-screen flex flex-col gap-10 fixed bg-[url(C:\Users\ritan\OneDrive\Desktop\Task-Proto\src\Assets\BGAPP.png)] bg-cover ">
        <Outlet />
    </div> 

  )
}

export default App