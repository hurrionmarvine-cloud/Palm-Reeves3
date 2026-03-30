import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Pmrv from './pmrv.jsx'
import './index.css'
import Home from './home.jsx'
import Sectiontwo from './Sectiontwo.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Pmrv />
    <Home/>
    <Sectiontwo/>
  </StrictMode>,
)
