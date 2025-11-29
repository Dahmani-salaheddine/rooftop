import React from 'react';

const GalleryGrid: React.FC = () => {
    const images = [
        '/path/to/image1.jpg',
        '/path/to/image2.jpg',
        '/path/to/image3.jpg',
        '/path/to/image4.jpg',
        '/path/to/image5.jpg',
        '/path/to/image6.jpg',
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
            {images.map((image, index) => (
                <div key={index} className="overflow-hidden rounded-lg shadow-lg">
                    <img src={image} alt={`Gallery image ${index + 1}`} className="w-full h-auto object-cover" />
                </div>
            ))}
        </div>
    );
};

export default GalleryGrid;