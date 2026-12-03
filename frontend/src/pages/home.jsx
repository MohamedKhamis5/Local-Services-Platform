import React from 'react'
import {useState,useEffect} from 'react'

function Home() {
  const [logged,isLoggedIn]=useState(false);
  const [message,setMessage]=useState('');
  const [user,setUser]=useState({});
  useEffect(()=>{
    fetch('http://localhost:3000/api/me',{credentials:'include'}).then(
        async(response)=>{
            const data = await response.json()
            if(response.ok){
                isLoggedIn(true);
                setUser(data.user);
            }else{
                isLoggedIn(false);
            }
        }
    )
  },[])
  const logoutHandler = async()=>{
    const response = await fetch('http://localhost:3000/api/user/logout',{credentials:'include'});
    const data = await response.json();
    if (response.ok){
        isLoggedIn(false);
        setUser({})
        setMessage(data.message);
    }
  }
  if(logged){
      return (
        <div className='p-5 flex flex-col'>
            You logged in Succefully
            
            <h1>
                {user.fname}{user.lname}
            </h1>
            <br/>
            <button onClick={logoutHandler} className='bg-amber-300 rounded-full p-2'>Log Out</button>
        </div>
      )
  }else{
    return(
        <div>
            {message?message:''}
            You are not logged in
        </div>
    )
  }
}

export default Home;