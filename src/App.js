import React, { useEffect } from 'react';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Experiance from './components/Experiance';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Aos from 'aos';
import "aos/dist/aos.css"
function App() {
  useEffect(() => {
   Aos.init();
    
  }, [])
  
  
  return (
    <>
  
   <Navbar />
   <div className='container'>
<Home/>
<Experiance/>
<Skills/>
<Projects/>
<Contact/>
   </div>
    </>
  );
}

export default App;
