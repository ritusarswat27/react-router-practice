import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import {
  RouterProvider , 
  createBrowserRouter , 
  createRoutesFromElements  , 
  Route
} from 'react-router-dom'
import App from './App.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contct.jsx'
import Github from './components/Github/Github.jsx'


//First way to create router
// const router = createBrowserRouter([
//   {
//     path : '/',
//     element : <App />,
//     children : [
//       {
//         path : '',
//         element : <Home />,
//       },
//       {
//         path : '/about',
//         element : <About />,
//       },
//       {
//         path : '/contact',
//         element : <Contact />,
//       }
//     ]
//   }
// ])

//Second way to create router
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route path='' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path="/github/:username" element={<Github />} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
