import React, { useState } from "react";
import type { Clothes } from "../App";
import "./Search.css";

type Props = {
  clothesList: Clothes[];
  onAddToBasket: (item: Clothes) => void;
};

function Search({ clothesList, onAddToBasket }: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Фильтрация без учета регистра
  const filteredResults = clothesList.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = () => {
    if (searchTerm.trim() !== "") {
      setHasSearched(true);
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    setHasSearched(false);
  };

  return (
    <div className="search-container">
      <header className="search-header">
        <h1 className="search-title">Поиск</h1>
        <p className="search-subtitle">Найдите идеальный элемент вашего гардероба</p>
      </header>
      
      <div className="search-bar-wrapper">
        <div className="search-input-group">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Например: куртка, кроссовки..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              if (hasSearched) setHasSearched(false); // Сброс состояния при редактировании
            }}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          {searchTerm && (
            <button className="clear-input-button" onClick={clearSearch} title="Очистить">
              ✕
            </button>
          )}
        </div>
        <button className="search-button" onClick={handleSearch}>
          Искать
        </button>
      </div>

      <main className="search-content">
        {!hasSearched ? (
          <div className="search-empty-state">
            <p className="hint-text">Начните вводить название товара для поиска.</p>
            <div className="search-suggestions">
              <span className="suggestion-chip" onClick={() => { setSearchTerm("футболка"); setHasSearched(true); }}>Футболка</span>
              <span className="suggestion-chip" onClick={() => { setSearchTerm("джинсы"); setHasSearched(true); }}>Джинсы</span>
              <span className="suggestion-chip" onClick={() => { setSearchTerm("худи"); setHasSearched(true); }}>Худи</span>
            </div>
          </div>
        ) : filteredResults.length > 0 ? (
          <div className="search-results-section">
            <h2 className="results-count">Найдено позиций: {filteredResults.length}</h2>
            
            
            <div className="katalog-grid">
              {filteredResults.map((item, index) => (
                <article className="katalog-card search-card-animation" key={index}>
                  <div className="card-image-wrapper">
                    <img 
                      src={item.url} 
                      alt={item.name} 
                      className="card-image" 
                      loading="lazy"
                    />
                  </div>
                  <div className="card-content">
                    <h3 className="card-title">{item.name}</h3>
                    <p className="card-price">{item.price} ₽</p>
                    <button 
                      className="card-button" 
                      onClick={() => onAddToBasket(item)}
                    >
                      В корзину
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="search-no-results">
            <span className="pulse-text">По запросу «{searchTerm}» ничего не найдено</span>
            <button className="reset-search-btn" onClick={clearSearch}>Сбросить поиск</button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Search;