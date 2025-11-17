import React from 'react'
import Sidebar from '../Componets/Sidebar'
import Navbar from '../Componets/Navbar'
import CompanyViewComments from '../Componets/ViewTaskComments'

function ViewTask() {
  return (
    <>
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar/>
        <div  className="flex-1 flex flex-col">
               <Navbar />
               
               <CompanyViewComments/>
        </div>
    </div>
  
  
    </>
  )
}

export default ViewTask
