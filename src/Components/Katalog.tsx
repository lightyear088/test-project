import React from "react";
import type { Clothes } from "../App";
import "./Katalog.css";

type Props = {
    clothesList: Clothes[];
    callback: (clothes: Clothes) => void;
};

const Katalog: React.FC<Props> = ({ clothesList, callback }) => {
    
    if (clothesList.length === 0) {
        return (
            <div className="katalog-container">
                <div className="katalog-loading">
                    <span className="pulse-text">Загрузка коллекции...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="katalog-container">
            <header className="katalog-header">
                <h1 className="katalog-title">Каталог</h1>
                <p className="katalog-subtitle">Новые поступления и эксклюзивные модели</p>
            </header>
            
            <div className="katalog-grid">
                {clothesList.map((item, index) => (
                    <article className="katalog-card" key={index}>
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
                                onClick={() => callback(item)}
                            >
                                В корзину
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default Katalog;