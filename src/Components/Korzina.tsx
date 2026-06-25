import React from "react";
import type { Clothes } from "../App";
import "./Korzina.css";

type Props = {
    n: Clothes[];
};

const Korzina: React.FC<Props> = ({ n }) => {

    const total = n.reduce((acc, item) => acc + Number(item.price || 0), 0);

    return (
        <div className="cart-container">
            <header className="cart-header">
                <h1 className="cart-title">Корзина</h1>
                <p className="cart-subtitle">
                    {n.length > 0 
                        ? `Выбрано товаров: ${n.length}` 
                        : "Управление вашими покупками"}
                </p>
            </header>

            {n.length === 0 ? (
                <div className="cart-empty-state">
                    <span className="pulse-text">Ваша корзина пока пуста</span>
                </div>
            ) : (
                <main className="cart-main">
                    <div className="cart-list">
                        {n.map((item, index) => (
                            <article className="cart-item" key={`${item.name}-${index}`}>
                                <div className="cart-item-image-wrapper">
                                    <img 
                                        className="cart-item-image" 
                                        src={item.url} 
                                        alt={item.name} 
                                        loading="lazy"
                                    />
                                </div>

                                <div className="cart-item-content">
                                    <h2 className="cart-item-name">{item.name}</h2>
                                    <p className="cart-item-price">{item.price} ₽</p>
                                </div>

                       
                                <button className="cart-item-remove" title="Убрать из корзины">
                                    ✕
                                </button>
                            </article>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <div className="cart-summary-row">
                            <span className="summary-label">Итого к оплате:</span>
                            <span className="summary-total">{total} ₽</span>
                        </div>
                        <button className="checkout-button">Оформить заказ</button>
                    </div>
                </main>
            )}
        </div>
    );
};

export default Korzina;