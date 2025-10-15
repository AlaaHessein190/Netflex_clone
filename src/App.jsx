import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Outlet, Route, RouterProvider } from 'react-router-dom'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Home from './pages/Home'
import { moviesData } from './api/Api'
import Favorite from './pages/Favorite'
import { Toaster } from 'react-hot-toast';


const Layout = () => {
  return(
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}
const App = () => {
  const router = createBrowserRouter(createRoutesFromElements(
    <Route>
      <Route path='/' element={<Layout/>}>
<Route index element={<Home/>} loader={moviesData}></Route>

      </Route>
      <Route path='/favorite' element={<Favorite/>}></Route>
    </Route>
  ))
  return (
  <div>
    <RouterProvider router={router}/>
   <Toaster position="top-center" reverseOrder={false} />
  </div>
  )
}

export default App