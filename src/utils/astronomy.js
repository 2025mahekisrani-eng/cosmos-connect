export const getMoonPhase = (date = new Date()) => {
    const synodicMonth = 29.53058867; // Days in a lunar cycle
    const knownNewMoon = new Date('2024-01-11T11:57:00Z'); // Reference New Moon

    const diffTime = date.getTime() - knownNewMoon.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    const phaseRatio = (diffDays % synodicMonth) / synodicMonth;

    // Normalize to 0-1
    let currentPhase = phaseRatio < 0 ? 1 + phaseRatio : phaseRatio;

    if (currentPhase < 0.03 || currentPhase > 0.97) return { name: "New Moon", icon: "🌑", percent: 0 };
    if (currentPhase < 0.22) return { name: "Waxing Crescent", icon: "mw-emoji:waxing_crescent_moon", percent: Math.round(currentPhase * 100) };
    if (currentPhase < 0.28) return { name: "First Quarter", icon: "🌓", percent: 50 };
    if (currentPhase < 0.47) return { name: "Waxing Gibbous", icon: "🌔", percent: Math.round(currentPhase * 100) };
    if (currentPhase < 0.53) return { name: "Full Moon", icon: "🌕", percent: 100 };
    if (currentPhase < 0.72) return { name: "Waning Gibbous", icon: "🌖", percent: Math.round((1 - currentPhase) * 100) };
    if (currentPhase < 0.78) return { name: "Last Quarter", icon: "🌗", percent: 50 };
    return { name: "Waning Crescent", icon: "🌘", percent: Math.round((1 - currentPhase) * 100) };
};

export const getDaysUntilFullMoon = (date = new Date()) => {
    const synodicMonth = 29.53058867;
    const knownNewMoon = new Date('2024-01-11T11:57:00Z');

    const diffTime = date.getTime() - knownNewMoon.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    const phase = (diffDays % synodicMonth);
    const daysUntil = synodicMonth - phase + (synodicMonth / 2); // Time to next Full Moon (approx)

    // Adjust if we passed the full moon in this cycle
    const result = daysUntil > synodicMonth ? daysUntil - synodicMonth : daysUntil;

    return Math.round(result);
};

export const getSeason = (date = new Date()) => {
    const month = date.getMonth();
    if (month >= 2 && month <= 4) return "Spring (Equinox approaching)";
    if (month >= 5 && month <= 7) return "Summer (Solstice active)";
    if (month >= 8 && month <= 10) return "Autumn (Equinox approaching)";
    return "Winter (Solstice active)";
};

export const getUpcomingEvents = () => {
    return [
        { id: 1, name: "Next Full Moon", date: `In ${getDaysUntilFullMoon()} days`, type: "Moon", description: "The moon will be fully illuminated." },
        { id: 2, name: "Perseids Peak", date: "Aug 12", type: "Meteor Shower", description: "Best meteor shower of the year (Annual)." },
        { id: 3, name: "Geminids Peak", date: "Dec 14", type: "Meteor Shower", description: "Reliable and bright meteors." },
        { id: 4, name: "Vernal Equinox", date: "Mar 20", type: "Equinox", description: "Day and night are roughly equal length." }
    ];
};
