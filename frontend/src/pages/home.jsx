
import {useState} from 'react'
import Banner from '../components/home components/Banner';
import ServicesSection from '../components/ServiceSection';
import HowWorks from '../components/home components/HowWorks';

function Home({log}) {
  const [message,]=useState('');
  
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
        <div className='mb-1 flex flex-col items-center '>
          <Banner />
          <ServicesSection />
          <HowWorks />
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
            {message || ''}
            You are not logged in
        </div>
    )
  }
}

export default Home;