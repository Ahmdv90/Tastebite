import React, { useEffect } from 'react'
import { Outlet, Navigate, useLocation, useNavigate } from 'react-router'
import Header from '../components/UI/Header'
import Footer from './../components/UI/Footer';


export default function PrivateLayout() {
    const navigate = useNavigate()
    const location =  useLocation()

    useEffect(() => {
      let token = localStorage.getItem("_token")
        if (!token) {
            return navigate('/')
        }
    }, [location])
  return (
    <div >
        <div className='flex-1 flex flex-col min-h-screen  overflow-y-hidden'>
          <Header />
          <div className='flex-1'>
        <Outlet />
          </div>
          <div><Footer /></div>
        </div>
    </div>
  )
}