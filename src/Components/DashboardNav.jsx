import React from 'react'
import { FaClock, FaPlus } from "react-icons/fa6";
import { FiRefreshCcw } from "react-icons/fi";
import { BiDotsVerticalRounded } from "react-icons/bi";
import "./DashboardNav.css"
const DashboardNav = ({showForm,setShowForm}) => {
    let handleAdd=()=>{
        setShowForm(true)
    }
  return (
    <div>
        <div className='dashboardNavContainer'>
            <div className='leftSide'>
                <h3>CNAPP Dashboard</h3>
            </div>
             <div className='rightSide'>
                <button onClick={handleAdd}>Add Widget <FaPlus/></button>
                <button><FiRefreshCcw/></button>
                <button><BiDotsVerticalRounded/></button>
                    <div className='lastSeen'> <button><FaClock/></button>
                <select>
                    <option>
                       Last 2days
                    </option>
                </select></div>
             </div>
        </div>
    </div>
  )
}

export default DashboardNav