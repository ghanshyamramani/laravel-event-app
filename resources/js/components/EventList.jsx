import React, { useState } from 'react';

const EventList = ({ title, events }) => {
    const [isOpen, setIsOpen] = useState(true);

    const toggleOpen = () => setIsOpen(!isOpen);

    return (
        <div className="mb-6 border rounded shadow-md overflow-hidden">
            <div
                className="bg-gray-100 p-4 font-bold flex justify-between items-center cursor-pointer hover:bg-gray-200"
                onClick={toggleOpen}
            >
                <span>{title} ({events.length})</span>
                <span>{isOpen ? '▲' : '▼'}</span>
            </div>
            {isOpen && (
                <div className="p-4 bg-white">
                    {events.length === 0 ? (
                        <p className="text-gray-500">No events in this category.</p>
                    ) : (
                        <div className="grid gap-4">
                            {events.map(event => (
                                <div key={event.id} className="border-b last:border-b-0 pb-2 last:pb-0">
                                    <h3 className="text-lg font-semibold">{event.title}</h3>
                                    <p className="text-sm text-gray-600">{event.date} {event.time}</p>
                                    <p className="text-gray-800">{event.description}</p>
                                    {event.location && <p className="text-sm text-gray-500 italic">Location: {event.location}</p>}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default EventList;
