import React from 'react';
import GalleryGrid from '../components/gallery/GalleryGrid';

const Gallery: React.FC = () => {
    return (
        <div className="gallery-page">
            <h1 className="gallery-title">Gallery</h1>
            <p className="gallery-description">Explore our exquisite dining experience through our gallery.</p>
            <GalleryGrid />
        </div>
    );
};

export default Gallery;