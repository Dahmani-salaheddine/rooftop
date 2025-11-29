import React from 'react';
import MenuCard from './MenuCard';

const menuItems = [
    {
        id: 1,
        name: 'Grilled Salmon',
        description: 'Freshly grilled salmon served with a lemon butter sauce.',
        price: 25.99,
        image: '/assets/images/grilled-salmon.jpg',
    },
    {
        id: 2,
        name: 'Steak Frites',
        description: 'Juicy ribeye steak served with crispy fries and garlic butter.',
        price: 29.99,
        image: '/assets/images/steak-frites.jpg',
    },
    {
        id: 3,
        name: 'Caesar Salad',
        description: 'Crisp romaine lettuce, parmesan cheese, and croutons with Caesar dressing.',
        price: 12.99,
        image: '/assets/images/caesar-salad.jpg',
    },
    {
        id: 4,
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a gooey center, served with vanilla ice cream.',
        price: 8.99,
        image: '/assets/images/chocolate-lava-cake.jpg',
    },
];

const MenuList: React.FC = () => {
    return (
        <div className="menu-list">
            {menuItems.map(item => (
                <MenuCard key={item.id} item={item} />
            ))}
        </div>
    );
};

export default MenuList;