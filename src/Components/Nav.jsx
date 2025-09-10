import React, { useState } from 'react'
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { MdOutlineNotificationsActive } from "react-icons/md";
import Widgets from './Widgets';
import "./Nav.css"
const Nav = () => {
let[input,setInput]=useState("")
    let handleChange=(e)=>{
        setInput(e.target.value)
    }
    let handleSubmit=()=>{

    }
  return (
    <>
    <div className='NavBar'>
        <div className='navContainer'>
            <div className='navLink'>
                <a href='#' style={{color:'gray'}}>home</a>
                <MdOutlineKeyboardArrowRight /> 
                <a href='/'>Dashboard v2</a>
            </div>
            <div className='rightSideNav'>
                <div className='searchBox'>
                    <button type='submit'><CiSearch onClick={handleSubmit}/></button><input type='text' name='category' placeholder='search anything' onChange={()=>{handleChange}}></input>
                </div>
                
            </div>
            <div className='dropDown'>
                    <select>
                        <option>user</option>
                    </select>
                   <MdOutlineNotificationsActive className='notification'/>
                </div>
        </div>
    </div>

<Widgets input={input} setInput={setInput}/>
    </>
  )
}

export default Nav