import React from "react";
import "./NavBar.css";

type Props = {
  m: number;
  callback: (page: string) => void;
  name: string;
  avatar: string;
};

function NavBar({ m, callback, name, avatar }: Props) {
  return (
    <nav className="navbar-container">
      <div className="navbar-content">
        {/* Левая часть - навигация */}
        <div className="navbar-links">
          <button className="nav-button" onClick={() => callback("Katalog")}>
            <span className="nav-icon">📦</span> Каталог
          </button>
          <button className="nav-button" onClick={() => callback("Search")}>
            <span className="nav-icon">🔍</span> Поиск
          </button>
          <button className="nav-button" onClick={() => callback("Korzina")}>
            <span className="nav-icon">🛒</span> Корзина
    
            {m > 0 && <span className="cart-badge">{m}</span>}
          </button>
        </div>


        <div className="navbar-profile" onClick={() => callback("Cabinet")}>
          <div className="profile-avatar-wrapper">
            <img 
              src={avatar || "/default-avatar.jpg"} 
              alt="avatar" 
              className="profile-avatar" 
            />
          </div>
          <span className="profile-name">{name || "Гость"}</span>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;