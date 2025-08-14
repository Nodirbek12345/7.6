import { memo } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="shadow-2xl p-5 sticky top-0 bg-white ">
     <NavLink  to={"/"}>Home</NavLink>
      <NavLink className="ml-5" to={"/contact"}>Contact</NavLink>
      <NavLink className="ml-5" to={"/about"}>About</NavLink>
    </header>
  );
};

export default memo(Header);