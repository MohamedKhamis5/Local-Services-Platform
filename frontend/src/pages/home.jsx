
import {useState} from 'react'
import Banner from '../components/home components/Banner';

function Home({log}) {
  const [message,setMessage]=useState('');
  
  // const logoutHandler = async()=>{
  //   const response = await fetch('http://localhost:3000/api/user/logout',{credentials:'include'});
  //   const data = await response.json();
  //   if (response.ok){
  //       isLoggedIn(false);
       
  //       setMessage(data.message);
  //   }
  // }
  if(log){
      return (
        <div className='p-5 flex flex-col'>
          <Banner />
            {/* You logged in Succefully
            
            <h1>
                {user.fname}{user.lname}
            </h1>
            <br/>
            <button onClick={logoutHandler} className='bg-amber-300 rounded-full p-2'>Log Out</button> */}
        </div>
      )
  }else{
    return(
        <div>
            {message?message:setMessage('')}
            You are not logged in
        </div>
    )
  }
}

export default Home;