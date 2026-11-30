import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../images';
import Logo from './Logo';
import { useCustomLogo } from '../hooks/useCustomLogo';

const Footer: React.FC = () => {
  const { customLogo } = useCustomLogo();

  return (
    <footer className="bg-mh-dark text-white pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
               {customLogo || IMAGES.logo ? (
                  <img 
                    src={customLogo || IMAGES.logo} 
                    alt="Coreq Systems NZ" 
                    className="h-16 w-auto object-contain max-w-[200px]"
                  />
               ) : (
                  <Logo dark={false} />
               )}
            </Link>
            <p className="text-slate-400 max-w-sm mb-6">
              New Zealand supplier of SUNGBOO electric orchard machinery, RTK-GNSS autonomous sprayers and LFP battery systems. Demonstrations and service based in Hawke's Bay.
            </p>
          </div>

          <div>
             <h5 className="font-bold text-lg mb-6 text-white">Quick Links</h5>
             <ul className="space-y-4 text-slate-400">
                <li><Link to="/our-story" className="hover:text-mh-green transition-colors">Our Story</Link></li>
                <li><Link to="/machinery" className="hover:text-mh-green transition-colors">Machinery</Link></li>
                <li><Link to="/battery-tech" className="hover:text-mh-green transition-colors">Battery Tech</Link></li>
                <li><Link to="/gallery" className="hover:text-mh-green transition-colors">Gallery</Link></li>
                <li><Link to="/service" className="hover:text-mh-green transition-colors">Service &amp; Support</Link></li>
                <li><Link to="/book-demo" className="hover:text-mh-green transition-colors">Book a Demo</Link></li>
             </ul>
          </div>

          <div>
             <h5 className="font-bold text-lg mb-6 text-white">Contact</h5>
             <ul className="space-y-4 text-slate-400">
                <li>Hawke's Bay, New Zealand</li>
                <li><a href="mailto:noah.s@coreq.co.nz" className="hover:text-mh-green transition-colors">noah.s@coreq.co.nz</a></li>
                <li><a href="tel:+64275007762" className="hover:text-mh-green transition-colors">+64 27 500 7762</a></li>
                <li className="pt-4">
                   <span className="inline-block w-3 h-3 bg-mh-green rounded-full mr-2 animate-pulse"></span>
                   Site Visit & Demo Available
                </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
           <p>&copy; {new Date().getFullYear()} Coreq Systems NZ. All rights reserved.</p>
           <p>Designed for NZ Orchards.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;