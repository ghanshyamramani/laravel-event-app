import React, { useState, useEffect } from 'react';
import axios from 'axios';
import EventList from './EventList';

function App() {
    const [events, setEvents] = useState({ today: [], future: [], past: [] });
    const [loading, setLoading] = useState(true);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/api/events');
            setEvents(response.data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    return (
        <div className="container mx-auto p-4">
            <header className="mb-4 flex justify-between items-center">
                <h1 className="text-3xl font-bold">Event Dashboard</h1>
                <button
                    onClick={fetchEvents}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Refresh
                </button>
            </header>

            {loading ? (
                <div className="text-center">Loading events...</div>
            ) : (
                <>
                    <EventList title="Today's Events" events={events.today} />
                    <EventList title="Future Events" events={events.future} />
                    <EventList title="Past Events" events={events.past} />
                </>
            )}
        </div>
    );
}

export default App;
