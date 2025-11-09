import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Hero from '../Components/Hero/Hero'
import Services from '../Components/Services/Services'
import AboutTeam from '../Components/AboutTeam/AboutTeam'
import Portfolio from '../Components/Portfolio/Portfolio'
import Contact from '../Components/Contact/Contact'

const Myroutes = createBrowserRouter(
  [{
        path:"/",
        element:<App />,
        children:[
            {
                path:"/services",
                element:<Services />
            },
            {
                index:true,
                element:<Hero />,
            },
            {
                path:"/aboutteam",
                element:<AboutTeam />
            },
            {
                path:"/portfolio",
                element:<Portfolio />
            },
            {
                path:"/contactus",
                element:<Contact />
            }
        ]
    }]
)

export default Myroutes