import React from 'react';

import { FaFacebookF } from 'react-icons/fa';
import { FaLinkedinIn, FaYoutube, FaXTwitter } from 'react-icons/fa6';
import NavLinks from './Navlinks';

const Footer = () => {
    return (
        <div>
            

<footer className="footer footer-horizontal footer-center bg-black text-primary-content p-10">
  <aside>

    <div className='flex gap-4 ' >
        <img src="https://i.ibb.co/G4bpMb0t/logo-footer.png" alt="" />

        <h1 className='text-4xl font-bold ' > Law.BD </h1>


    </div>

    <div>
         <ul className=" flex gap-10 px-1 mt-4  ">
        
               <NavLinks></NavLinks>
              
            </ul>
    </div>
    
    
    
  </aside>
  <nav>
      <div className="flex space-x-4">
      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
        <FaFacebookF className="text-blue-600 " size={30} />
      </a>
      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
        <FaLinkedinIn className="text-blue-700 hover:text-blue-900" size={30} />
      </a>
      <a href="https://x.com" target="_blank" rel="noopener noreferrer">
        <FaXTwitter className="text-gray-700" size={30} />
      </a>
      <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
        <FaYoutube className="text-red-600 hover:text-red-800" size={30} />
      </a>
    </div>
  </nav>
</footer>



        </div>
    );
};

export default Footer;