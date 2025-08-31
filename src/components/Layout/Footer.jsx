import { Link } from "react-router-dom";
import { useState } from "react";
import ArrowDown from "../../assets/arrow-down.svg";
import LogoChill from "../../assets/chill-logo.png";

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenBantuan, setIsOpenBantuan] = useState(false);

  return (
    <footer>
      <div className="grid span-3 gap-y-10 px-8 py-10 border border-gray-800/80 sm:px-10 lg:px-16 w-full lg:grid-cols-[0.8fr_2fr] md:grid-cols-[1fr_2.5fr]">
        <div className="flex flex-col lg:justify-center space-y-6 lg:space-y-6">
          <img src={LogoChill} height="24" width="140" alt="Chill Website Logo" />
          <p className="font-myfont text-gray-500 text-base font-normal">@2023 Chill All Rights Reserved</p>
        </div>

        {/* Desktop */}
        <div className="hidden lg:grid lg:grid-cols-[2fr_1fr] md:grid md:grid-cols-[1fr_0.5fr]">
          <div className="lg:space-y-5 md:space-y-5">
            <h1 className="font-myfont md:text-white md:text-lg md:font-medium lg:text-white lg:text-lg lg:font-medium">Genre</h1>
            <div className="md:grid md:gap-y-4 md:grid-cols-2 lg:grid lg:grid-cols-4">
              <div>
                <ul className="space-y-3">
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Aksi</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Anak-Anak</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Anime</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Britania</Link></li>
                </ul>
              </div>
              <div>
                <ul className="space-y-3">
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Drama</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Fantasi</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Kejahatan</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">KDrama</Link></li>
                </ul>
              </div>
              <div>
                <ul className="space-y-3">
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Komedi</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Petualangan</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Perang</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Romantis</Link></li>
                </ul>
              </div>
              <div>
                <ul className="space-y-3">
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Sains & Alam</Link></li>
                  <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Thriller</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:ml-auto lg:space-y-5 md:space-y-5">
            <h1 className="font-myfont md:text-white md:text-lg md:font-medium lg:text-white lg:text-lg lg:font-medium">Bantuan</h1>
            <ul className="space-y-3">
              <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">FAQ</Link></li>
              <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Kontak Kami</Link></li>
              <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Privasi</Link></li>
              <li className="font-myfont md:text-lg md:font-normal md:text-gray-500 lg:text-lg lg:font-normal lg:text-gray-500"><Link to="#">Syarat & Ketentuan</Link></li>
            </ul>
          </div>
        </div>

        {/* Mobile */}
        <div className="w-ful flex flex-col gap-y-4 md:hidden lg:hidden">
          <div>
            <div onClick={() => setIsOpen(!isOpen)} className="flex items-center mb-4">
              <span className="text-white text-lg font-medium cursor-pointer mr-auto">Genre</span>
              <img src={ArrowDown} className={`transition-transform duration-300 ${isOpen ? "-rotate-180" : "rotate-0"}`} alt="" />
            </div>
            {isOpen && (
              <div>
                <ul className="grid grid-rows-8 grid-flow-col gap-y-3 gap-x-3">
                  {["Aksi","Anak-Anak","Anime","Britania","Drama","Fantasi","Kejahatan","KDrama","Komedi","Petualangan","Perang","Romantis","Sains & Alam","Thriller"].map((v)=>(
                    <li key={v} className="font-myfont text-gray-500 text-base font-medium"><Link to="#"> {v}</Link></li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <div onClick={() => setIsOpenBantuan(!isOpenBantuan)} className="flex items-center mb-4">
              <span className="text-white text-lg font-medium cursor-pointer mr-auto">Bantuan</span>
              <img src={ArrowDown} className={`transition-transform duration-300 ${isOpenBantuan ? "-rotate-180" : "rotate-0"}`} alt="" />
            </div>

            {isOpenBantuan && (
              <div>
                <ul className="grid grid-cols gap-y-3">
                  {["FAQ","Kontak Kami","Privasi","Syarat & Ketentuan"].map((v)=>(
                    <li key={v} className="font-myfont text-gray-500 text-base font-medium"><a href="#"> {v}</a></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
