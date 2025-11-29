import React from 'react';
import Hero from '../components/hero/Hero';
import MenuList from '../components/menu/MenuList';
import GalleryGrid from '../components/gallery/GalleryGrid';
import EventCard from '../components/events/EventCard';

const Home: React.FC = () => {
    return (
        <div>
            <Hero />
            <section>
                <h2>Our Menu</h2>
                <MenuList />
            </section>
            <section>
                <h2>Gallery</h2>
                <GalleryGrid />
            </section>
            <section>
                <h2>Upcoming Events</h2>
                <EventCard />
            </section>
        </div>
    );
};

export default Home;