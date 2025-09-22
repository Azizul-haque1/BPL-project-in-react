import React from 'react';
import navImg from '../../assets/logo.png'
import currencyImg from '../../assets/Currency.png'

const NavBar = () => {
    return (
          <div class="navbar w-11/12 mx-auto">
  <div class="flex-1 w-full">
    <img src={navImg} alt="" />
    </div>
  <div class="flex gap-2">
    <span>6000000000 👤</span> <img src={currencyImg} alt="" />
  </div>
</div>
    );
};

export default NavBar;