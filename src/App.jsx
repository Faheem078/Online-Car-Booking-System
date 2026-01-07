import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from './components/Layout'
import Home from './components/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Car from './pages/Car'
import About from './pages/About'
import Contact from './pages/Contact'
import BookNow from './pages/BookNow'
import CarDetails from './pages/CarDetails'
import Admin from './pages/Admin'
import AdminLogin from './pages/AdminLogin'
const App = () => {
  return (
    <Router>
      <Layout />
      <Routes>
        <Route path='/' index element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/car' element={<Car />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/book-now' element={<BookNow />} />
        <Route path='/car-details' element={<CarDetails />} />
        <Route path='/admin-login' element={<AdminLogin />} />
        <Route path='/admin' element={<Admin />} />
      </Routes>
    </Router>
  )
}

export default App
