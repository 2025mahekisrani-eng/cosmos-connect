import React, { useState } from 'react';

const ClimateImpact = () => {
    const [location, setLocation] = useState("");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeatherData = async (e) => {
        e.preventDefault();
        if (!location.trim()) return;

        setLoading(true);
        setError(null);
        setData(null);

        try {
            // 1. Geocoding API to get Lat/Lon
            const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1&language=en&format=json`);
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error("Location not found. Please try a major city name.");
            }

            const { latitude, longitude, name, country } = geoData.results[0];

            // 2. Weather API
            const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`);
            const weatherData = await weatherRes.json();

            const current = weatherData.current;

            // 3. Interpret Data
            let impactAlerts = [];
            let agriImpact = "Conditions are stable for most crops.";

            // Weather Codes (WMO)
            // 0=Clear, 1-3=Cloudy, 50-67=Rain, 71-77=Snow, 95-99=Thunderstorm
            const code = current.weather_code;

            if (code >= 95) {
                impactAlerts.push("⚡ Severe Thunderstorm Warning");
                agriImpact = "High risk of crop damage due to storms. Secure loose equipment.";
            } else if (code >= 51 && code <= 67) {
                impactAlerts.push("🌧️ Rain detailed: Soil moisture levels rising.");
                agriImpact = "Good for water-intensive crops, but risk of fungal diseases.";
            } else if (code === 0) {
                impactAlerts.push("☀️ Clear Skies: High UV Index expected.");
                if (current.temperature_2m > 30) {
                    agriImpact = "Heat stress risk. Ensure irrigation for sensitive crops.";
                }
            }

            if (current.wind_speed_10m > 20) {
                impactAlerts.push("💨 High Wind Alert");
            }

            setData({
                region: `${name}, ${country}`,
                temperature: `${current.temperature_2m}${weatherData.current_units.temperature_2m}`,
                condition: decodeWeatherCode(code),
                humidity: `${current.relative_humidity_2m}%`,
                wind: `${current.wind_speed_10m} km/h`,
                alerts: impactAlerts.length > 0 ? impactAlerts : ["No severe weather alerts at this time."],
                agriculture: agriImpact
            });

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const decodeWeatherCode = (code) => {
        if (code === 0) return "Clear Sky";
        if (code <= 3) return "Partly Cloudy";
        if (code <= 48) return "Foggy";
        if (code <= 67) return "Rainy";
        if (code <= 77) return "Snow";
        if (code >= 95) return "Thunderstorms";
        return "Overcast";
    };

    return (
        <div className="page-container">
            <h1 className="glow-text" style={{ textAlign: 'center' }}>Real-Time Climate Monitor</h1>

            <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px', margin: '2rem auto' }}>
                <form onSubmit={fetchWeatherData} style={{ display: 'flex', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Enter City (e.g., Tokyo, New York)"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        style={{
                            flex: 1,
                            padding: '1rem',
                            borderRadius: '8px',
                            border: '1px solid var(--glass-border)',
                            background: 'rgba(255,255,255,0.05)',
                            color: 'white'
                        }}
                    />
                    <button type="submit" disabled={loading} style={{ background: 'var(--primary-glow)', border: 'none' }}>
                        {loading ? 'Scanning...' : 'Analyze'}
                    </button>
                </form>
                {error && <p style={{ color: '#ff4d4d', marginTop: '1rem' }}>❌ {error}</p>}
            </div>

            {data && (
                <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>

                    {/* Main Stats */}
                    <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '3rem', margin: '0.5rem 0' }}>{data.temperature}</h2>
                        <p style={{ fontSize: '1.2rem', color: 'var(--secondary-glow)' }}>{data.condition}</p>
                        <p style={{ color: 'var(--text-muted)' }}>📍 {data.region}</p>
                    </div>

                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-pink)' }}>
                        <h3>⚠️ Live Alerts</h3>
                        <ul style={{ paddingLeft: '1.2rem', color: '#ffbdcb', marginTop: '0.5rem' }}>
                            {data.alerts.map((alert, i) => <li key={i}>{alert}</li>)}
                        </ul>
                        <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>Humidity: {data.humidity} | Wind: {data.wind}</p>
                    </div>

                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #00c853' }}>
                        <h3>🌱 Agriculture Impact</h3>
                        <p style={{ marginTop: '0.5rem', lineHeight: '1.6' }}>{data.agriculture}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClimateImpact;
