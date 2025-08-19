import React from 'react'
import { Navigate, Outlet } from 'react-router'

export default function MainLayout() {
  let token = localStorage.getItem("_token")
  if(token){
     return <Navigate to={"/home"} />
  }
  return (
    <div >
        <Outlet />
    </div>
  )
}
