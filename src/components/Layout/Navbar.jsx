import { Link } from "react-router-dom";
import { useState } from "react";
import ArrowDown from "../../assets/arrow-down.svg";
import Profile from "../../assets/profile.svg";
import Star from "../../assets/star.svg";
import IconLogout from "../../assets/logout.svg";
import LogoChill from "../../assets/chill-logo.png";
import IconChill from "../../assets/chill.svg";
import UserIcon from "../../assets/user.png";
import PrimaryButton from "../Buttons/PrimaryButton.jsx";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const handleUserMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-prime px-8 py-6 sm:px-10 lg:px-16 fixed z-50 w-full transition-all duration-300">
      <div className="mx-auto flex w-full sm:gap-10 items-center">
        <Link to="/">
          <img
            src={LogoChill}
            height="24"
            width="140"
            alt="chill logo"
            className="hidden sm:block"
          />
        </Link>
        <Link to="/">
          <img
            src={IconChill}
            height="24"
            width="24"
            alt="mobile chill Logo"
            className="sm:hidden block mr-6"
          />
        </Link>
        <ul className="flex items-center gap-5 sm:gap-10 text-sm sm:text-lg font-medium mr-auto">
          <li className="text-white hover:text-gray-400 font-myfont">
            <Link to="/Series">Series</Link>
          </li>
          <li className="text-white hover:text-gray-400 font-myfont">
            <Link to="/Film">Film</Link>
          </li>
          <li className="text-white hover:text-gray-400 font-myfont">
            <Link to="/DaftarSaya">Daftar Saya</Link>
          </li>
        </ul>

        <div className="relative">
          <PrimaryButton
            type="button"
            className="flex items-center gap-2 sm:gap-4 cursor-pointer"
            onClick={handleUserMenu}
          >
            <img src={UserIcon} alt="user account" className="w-8 lg:w-10" />
            <img
              src={ArrowDown}
              alt="toggle"
              className={`transition-transform duration-300 ${isOpen ? "-rotate-180" : "rotate-0"}`}
            />
          </PrimaryButton>

          {isOpen && (
            <div className="absolute right-0 bg-prime rounded-md w-40 mt-4 shadow-2xl bg-background">
              <Link
                to="#"
                className="w-full font-myfont text-white text-sm flex items-center font-medium p-3 gap-3 rounded-t hover:rounded-t-md hover:bg-secondary/30"
              >
                <img src={Profile} alt="" /><span>Profil Saya</span>
              </Link>
              <Link
                to="#"
                className="w-full font-myfont text-white text-sm flex items-center font-medium p-3 gap-3 hover:bg-secondary/30"
              >
                <img src={Star} alt="" /><span>Ubah Premium</span>
              </Link>
              <Link
                to="/Login"
                className="w-full font-myfont text-white text-sm flex items-center font-medium p-3 gap-3 hover:bg-secondary/30 rounded-b hover:rounded-b-md"
              >
                <img src={IconLogout} alt="" /><span>Keluar</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
