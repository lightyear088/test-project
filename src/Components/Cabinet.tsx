import React, { useState, useEffect } from "react";
import "./Cabinet.css";

type Props = {
  name: string;
  setName: (value: string) => void;
  avatar: string;
  setAvatar: (value: string) => void;
};

function Cabinet({ name, setName, avatar, setAvatar }: Props) {
  const [style, setStyle] = useState("");
  const [brand, setBrand] = useState("");
  const [localAvatar, setLocalAvatar] = useState(avatar);
  const [address, setAddress] = useState("");

  
  useEffect(() => {
    const savedStyle = localStorage.getItem("userStyle");
    const savedBrand = localStorage.getItem("userBrand");
    const savedAddress = localStorage.getItem("userAddress");
    if (savedStyle) setStyle(savedStyle);
    if (savedBrand) setBrand(savedBrand);
    if (savedAddress) setAddress(savedAddress);
  }, []);

  useEffect(() => {
    localStorage.setItem("userStyle", style);
  }, [style]);

  useEffect(() => {
    localStorage.setItem("userBrand", brand);
  }, [brand]);

  useEffect(() => {
    localStorage.setItem("userAddress", address);
  }, [address]);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setLocalAvatar(imageUrl);
      setAvatar(imageUrl);
      localStorage.setItem("avatar", imageUrl);
    }
  };

  return (
    <div className="cabinet-container">
      <header className="cabinet-header">
        <h1 className="cabinet-title">Личный кабинет</h1>
        <p className="cabinet-subtitle">Управление вашим премиальным стилем и профилем</p>
      </header>

      <main className="cabinet-content">
        {/* Секция Аватара */}
        <section className="cabinet-section">
          <h3 className="section-label">Ваш аватар</h3>
          <div className="avatar-control-group">
            <div className="main-avatar-wrapper">
              <img
                src={localAvatar || "/default-avatar.jpg"}
                alt="Аватар"
                className="main-avatar-img"
              />
            </div>
            <div className="avatar-selection-zone">
              <div className="preset-avatars">
                <img
                  src="/men.jpg"
                  alt="Мужской аватар"
                  className={`preset-avatar-img ${localAvatar === "/men.jpg" ? "active" : ""}`}
                  onClick={() => {
                    setLocalAvatar("/men.jpg");
                    setAvatar("/men.jpg");
                  }}
                />
                <img
                  src="/woman.jpg"
                  alt="Женский аватар"
                  className={`preset-avatar-img ${localAvatar === "/woman.jpg" ? "active" : ""}`}
                  onClick={() => {
                    setLocalAvatar("/woman.jpg");
                    setAvatar("/woman.jpg");
                  }}
                />
              </div>
              <label className="custom-file-upload">
                <span>Загрузить фото</span>
                <input type="file" accept="image/*" onChange={handleAvatarUpload} />
              </label>
            </div>
          </div>
        </section>

        
        <section className="cabinet-section">
          <h3 className="section-label">Имя пользователя</h3>
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Введите ваше имя"
              className="cabinet-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          {name && <p className="status-hint">Рады видеть вас, <span className="highlight">{name}</span>!</p>}
        </section>

        <section className="cabinet-section">
          <h3 className="section-label">Любимый стиль одежды</h3>
          <div className="select-wrapper">
            <select 
              value={style} 
              onChange={(e) => setStyle(e.target.value)}
              className="cabinet-select"
            >
              <option value="">Выберите стиль из коллекции</option>
              <option value="Streetwear">Streetwear</option>
              <option value="Drill">Drill</option>
              <option value="Classic">Classic</option>
            </select>
          </div>
          {style && <p className="status-hint">Текущий вектор стиля: <span className="highlight">{style}</span></p>}
        </section>


        <section className="cabinet-section">
          <h3 className="section-label">Любимый бренд</h3>
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Например, Balenciaga, Nike..."
              className="cabinet-input"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            />
          </div>
          {brand && <p className="status-hint">Предпочтение отдано: <span className="highlight">{brand}</span></p>}
        </section>


        <section className="cabinet-section">
          <h3 className="section-label">Адрес доставки</h3>
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Город, улица, дом, квартира"
              className="cabinet-input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          {address && <p className="status-hint">Адрес верифицирован для отправлений</p>}
        </section>
      </main>
    </div>
  );
}

export default Cabinet;
