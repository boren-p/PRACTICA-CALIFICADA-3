import React from 'react';

const Home = () => {
    return (
        <>
        <div style={{backgroundImage:"url('/themewagon/themewagon/1.home/illustration1.png')"}} className='h-[681px] w-full bg-no-repeat bg-top-right bg-size-[auto_550px]'>
        </div>
        <div className=' px-40 h-40 w-full border-y flex items-center justify-around'>
            <img src="/themewagon\themewagon\1.home\google.png" alt="Google" className='size-40 object-contain'/>
            <img src="/themewagon\themewagon\1.home\netflix.png" alt="Netflix" className='size-40 object-contain'/>
            <img src="/themewagon\themewagon\1.home\microsoft.png" alt="Microsoft" className='size-40 object-contain'/>
            <img src="/themewagon\themewagon\1.home\themewagon.png" alt="ThemeWagon" className='size-40 object-contain'/>
            <img src="/themewagon\themewagon\1.home\mailbuster.png" alt="MailBLuster" className='size-40 object-contain'/>
        </div>
        </>
    );
}

export default Home;
