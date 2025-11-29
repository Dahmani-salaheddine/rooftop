import React from 'react';
import EventCard from '../components/events/EventCard';

const Events = () => {
    const events = [
        {
            id: 1,
            title: 'Wine Tasting Night',
            date: '2023-11-15',
            description: 'Join us for an exclusive wine tasting experience with a selection of fine wines.',
            image: '/path/to/image1.jpg',
        },
        {
            id: 2,
            title: 'Live Jazz Evening',
            date: '2023-11-22',
            description: 'Enjoy a night of live jazz music while savoring our special menu.',
            image: '/path/to/image2.jpg',
        },
        {
            id: 3,
            title: 'Thanksgiving Dinner',
            date: '2023-11-30',
            description: 'Celebrate Thanksgiving with a special dinner featuring traditional dishes.',
            image: '/path/to/image3.jpg',
        },
    ];

    return (
        <div className="events-page">
            <h1>Upcoming Events</h1>
            <div className="events-list">
                {events.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default Events;