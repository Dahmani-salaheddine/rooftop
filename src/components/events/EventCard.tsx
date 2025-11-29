import React from 'react';

interface EventCardProps {
    title: string;
    date: string;
    description: string;
    imageUrl: string;
}

const EventCard: React.FC<EventCardProps> = ({ title, date, description, imageUrl }) => {
    return (
        <div className="event-card">
            <img src={imageUrl} alt={title} className="event-card-image" />
            <div className="event-card-content">
                <h3 className="event-card-title">{title}</h3>
                <p className="event-card-date">{date}</p>
                <p className="event-card-description">{description}</p>
            </div>
        </div>
    );
};

export default EventCard;