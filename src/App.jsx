import React from 'react';
import Navbar from './Component/Navbar';
import Banner from './Component/Banner';

const App = () => {
  return (
    <div>
     <Navbar></Navbar>
   <div className='mt-20'>
      <Banner></Banner>
   </div>
    </div>
  );
};

export default App;
