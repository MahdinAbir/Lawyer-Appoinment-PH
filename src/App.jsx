
import { Outlet } from 'react-router'
import './App.css'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Banner from './Components/Banner'

function App() {
  

  return (
    <>
      <Navbar></Navbar>
      
      <Outlet></Outlet>
      <Footer></Footer>
      
    
     
    </>
  )
}

export default App
