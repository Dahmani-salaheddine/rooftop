import React from 'react';

interface MenuCardProps {
    image: string;
    name: string;
    description: string;
    price: string;
}

const MenuCard: React.FC<MenuCardProps> = ({ image, name, description, price }) => {
    return (
        <div className="menu-card">
            <img src={image} alt={name} className="menu-card-image" />
            <div className="menu-card-content">
                <h3 className="menu-card-name">{name}</h3>
                <p className="menu-card-description">{description}</p>
                <span className="menu-card-price">{price}</span>
                <button className="menu-card-button">Add to Cart</button>
            </div>
        </div>
    );
};

export default MenuCard;