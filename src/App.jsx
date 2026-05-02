import { useMemo, useState } from 'react';
import { Bell, CalendarDays, Hotel, MapPinned, Plane, Sparkles, WalletCards } from 'lucide-react';

const destinationData = {
  dubai: {
    places: ['Burj Khalifa', 'Dubai Mall', 'Desert Safari', 'Dubai Marina', 'Jumeirah Beach'],
    food: ['Arabic shawarma', 'Mandi', 'Emirati luqaimat', 'Seafood dinner'],
    tips: 'Use metro for budget travel and book desert safari one day earlier.',
  },
  turkey: {
    places: ['Hagia Sophia', 'Blue Mosque', 'Bosphorus Cruise', 'Grand Bazaar', 'Cappadocia viewpoint'],
    food: ['Turkish breakfast', 'Kebabs', 'Baklava', 'Turkish tea'],
    tips: 'Keep comfortable shoes because old city walking routes are long.',
  },
  paris: {
    places: ['Eiffel Tower', 'Louvre Museum', 'Seine River', 'Montmartre', 'Notre-Dame area'],
    food: ['Croissants', 'French coffee', 'Crepes', 'Fine dining dinner'],
    tips: 'Reserve museum tickets online to avoid long queues.',
  },
  malaysia: {
    places: ['Petronas Towers', 'Batu Caves', 'KLCC Park', 'Bukit Bintang', 'Langkawi beach'],
    food: ['Nasi lemak', 'Satay', 'Roti canai', 'Street food night market'],
    tips: 'Use Grab for easy transport and keep rain protection in bag.',
  },
  default: {
    places: ['Main city landmark', 'Local market', 'Museum or cultural spot', 'Nature viewpoint', 'Popular food street'],
    food: ['Local breakfast', 'Traditional lunch', 'Street food', 'Popular dinner spot'],
    tips: 'Check local weather, keep digital copies of documents and book important activities early.',
  },
};

const budgetSuggestions = {
  Low: {
    stay: 'Budget hotel / hostel near public transport',
    transport: 'Public transport, shared rides and walking routes',
    food: 'Street food, local cafes and affordable restaurants',
  },
  Medium: {
    stay: '3-star hotel or serviced apartment in central area',
    transport: 'Mix of public transport and ride-hailing apps',
    food: 'Popular restaurants with balanced daily spending',
  },
  High: {
    stay: '4/5-star hotel with premium location',
    transport: 'Private transfers and premium guided tours',
    food: 'Fine dining and curated food experiences',
  },
};

function App() {
  const [form, setForm] = useState({
    destination: '',
    days: 3,
    budget: 'Medium',
    interest: 'Adventure',
    date: '',
    travelers: 1,
  });

  const [plan, setPlan] = useState(null);
  const [reminderStatus, setReminderStatus] = useState('');

  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const getDestinationInfo = (destination) => {
    const key = destination.trim().toLowerCase();
    return destinationData[key] || destinationData.default;
  };

  const generateItinerary = () => {
    if (!form.destination.trim() || !form.date || !form.days) {
      alert('Please enter destination, travel date and number of days.');
      return;
    }

    const totalDays = Math.max(1, Math.min(Number(form.days), 14));
    const info = getDestinationInfo(form.destination);
    const budget = budgetSuggestions[form.budget];

    const itinerary = Array.from({ length: totalDays }, (_, index) => {
      const place = info.places[index % info.places.length];
      const secondPlace = info.places[(index + 1) % info.places.length];
      const food = info.food[index % info.food.length];

      const morningMap = {
        Adventure: `Start with an active visit to ${place}, then explore nearby outdoor spots.`,
        Food: `Begin with ${food}, then visit a famous cafe or local breakfast area.`,
        Relaxing: `Enjoy a slow morning near ${place} with coffee and light sightseeing.`,
        Culture: `Visit ${place} and learn about local history, architecture and traditions.`,
      };

      return {
        day: index + 1,
        title: `Day ${index + 1}: ${place}`,
        morning: morningMap[form.interest],
        afternoon: `Go to ${secondPlace}. Recommended style: ${budget.transport}.`,
        evening: `Dinner plan: ${food}. End the day with a local market, viewpoint or night walk.`,
      };
    });

    setPlan({
      ...form,
      days: totalDays,
      destination: form.destination.trim(),
      itinerary,
      suggestions: budget,
      tips: info.tips,
    });

    setReminderStatus('');
  };

  const setTripReminder = async () => {
    if (!plan) return;

    if (!('Notification' in window)) {
      setReminderStatus('Notifications are not supported in this browser.');
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission === 'granted') {
      new Notification('AI Trip Planner Reminder', {
        body: `Reminder set for your ${plan.destination} trip on ${plan.date}.`,
      });
      setReminderStatus('Reminder notification sent successfully.');
    } else {
      setReminderStatus('Notification permission was not allowed.');
    }
  };

  return (
    <main className="app-shell">
      <section className="hero-section">
        <div className="badge"><Sparkles size={16} /> Agentic AI Project</div>
        <h1>AI Trip Planner</h1>
        <p>Plan personalized trips with itinerary generation, booking suggestions and reminder notifications.</p>
      </section>

      <section className="planner-grid">
        <div className="form-card">
          <h2>Plan Your Trip</h2>
          <p className="muted">Fill the details and the agent will create a smart day-wise plan.</p>

          <label>Destination</label>
          <input name="destination" value={form.destination} onChange={handleChange} placeholder="Dubai, Turkey, Paris, Malaysia..." />

          <div className="two-col">
            <div>
              <label>Travel Date</label>
              <input name="date" type="date" min={today} value={form.date} onChange={handleChange} />
            </div>
            <div>
              <label>Days</label>
              <input name="days" type="number" min="1" max="14" value={form.days} onChange={handleChange} />
            </div>
          </div>

          <div className="two-col">
            <div>
              <label>Budget</label>
              <select name="budget" value={form.budget} onChange={handleChange}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <label>Travelers</label>
              <input name="travelers" type="number" min="1" value={form.travelers} onChange={handleChange} />
            </div>
          </div>

          <label>Interest</label>
          <select name="interest" value={form.interest} onChange={handleChange}>
            <option>Adventure</option>
            <option>Food</option>
            <option>Relaxing</option>
            <option>Culture</option>
          </select>

          <button onClick={generateItinerary}><Sparkles size={18} /> Generate AI Itinerary</button>
        </div>

        <div className="output-card">
          {!plan ? (
            <div className="empty-state">
              <MapPinned size={54} />
              <h2>Your itinerary will appear here</h2>
              <p>Enter your trip details to generate a personalized travel plan.</p>
            </div>
          ) : (
            <>
              <div className="result-header">
                <div>
                  <h2>{plan.destination} Trip Plan</h2>
                  <p>{plan.days} days • {plan.travelers} traveler(s) • {plan.budget} budget • {plan.interest}</p>
                </div>
                <CalendarDays size={34} />
              </div>

              <div className="suggestion-grid">
                <div><Hotel /><strong>Stay</strong><span>{plan.suggestions.stay}</span></div>
                <div><Plane /><strong>Transport</strong><span>{plan.suggestions.transport}</span></div>
                <div><WalletCards /><strong>Food Budget</strong><span>{plan.suggestions.food}</span></div>
              </div>

              <div className="booking-box">
                <h3>Booking Suggestions</h3>
                <div className="booking-links">
                  <a href="https://www.booking.com" target="_blank" rel="noreferrer">Hotels</a>
                  <a href="https://www.skyscanner.com" target="_blank" rel="noreferrer">Flights</a>
                  <a href="https://www.tripadvisor.com" target="_blank" rel="noreferrer">Activities</a>
                </div>
              </div>

              <h3>AI Itinerary</h3>
              <div className="itinerary-list">
                {plan.itinerary.map((item) => (
                  <article className="day-card" key={item.day}>
                    <span>Day {item.day}</span>
                    <h4>{item.title}</h4>
                    <p><b>Morning:</b> {item.morning}</p>
                    <p><b>Afternoon:</b> {item.afternoon}</p>
                    <p><b>Evening:</b> {item.evening}</p>
                  </article>
                ))}
              </div>

              <div className="tips-box">
                <strong>Smart Travel Update:</strong> {plan.tips}
              </div>

              <button className="dark-btn" onClick={setTripReminder}><Bell size={18} /> Send Reminder Notification</button>
              {reminderStatus && <p className="status-text">{reminderStatus}</p>}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
