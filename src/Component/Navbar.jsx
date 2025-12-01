import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return !isScrolled ? (
    <div className="flex justify-between items-center mx-auto bg-white shadow p-7 rounded-full font-bold transition-all duration-300 mt-10 w-full max-w-[1300px] ">
      <div className="flex gap-20">
        <h1 className="text-[#8d5fd8] text-2xl">ESKIMI</h1>
        <a className="hover:text-[#8d5fd8]" href="#">
          Advertisers
        </a>
        <a className="hover:text-[#8d5fd8]" href="#">
          Publishers
        </a>
        <a className="hover:text-[#8d5fd8]" href="#">
          Ad gallery
        </a>
        <a className="hover:text-[#8d5fd8]" href="#">
          Client stories
        </a>
        <a className="hover:text-[#8d5fd8]" href="#">
          Company
        </a>
      </div>
         <div className="flex gap-5">
          <button className="hover:text-[#8d5fd8]">Log in</button>
          <button className="text-white bg-[#8d5fd8] px-4 py-2 rounded-full">Book a Demo</button>
          <button className="hover:text-[#8d5fd8] px-4 py-2 rounded-full border-2 border-[#8d5fd8]">Contact</button>
        </div>
    </div>
  ) : (
    <div className="bg-white shadow-2xl transition-all  top-0 right-0 left-0 fixed p-8 ">
      <div className="flex justify-between items-center max-w-[1300px]    font-bold  mx-auto">
        <div className="flex gap-20">
          <h1 className="text-[#8d5fd8] text-2xl">ESKIMI</h1>
          <a className="hover:text-[#8d5fd8]" href="#">
            Advertisers
          </a>
          <a className="hover:text-[#8d5fd8]" href="#">
            Publishers
          </a>
          <a className="hover:text-[#8d5fd8]" href="#">
            Ad gallery
          </a>
          <a className="hover:text-[#8d5fd8]" href="#">
            Client stories
          </a>
          <a className="hover:text-[#8d5fd8]" href="#">
            Company
          </a>
        </div>
        <div className="flex gap-5">
          <button className="hover:text-[#8d5fd8]">Log in</button>
          <button className="text-white bg-[#8d5fd8] px-4 py-2 rounded-full">Book a Demo</button>
          <button className="hover:text-[#8d5fd8] px-4 py-2 rounded-full border-2 border-[#8d5fd8] text-[#8d5fd8]">Contact</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
