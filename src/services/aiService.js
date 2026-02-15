export const AIService = {
    getKey: () => localStorage.getItem('cosmos_api_key'),

    setKey: (key) => localStorage.setItem('cosmos_api_key', key),

    removeKey: () => localStorage.removeItem('cosmos_api_key'),

    async chat(message, history = []) {
        const apiKey = this.getKey();

        // 1. Mock Mode (No API Key)
        if (!apiKey) {
            return new Promise(resolve => {
                setTimeout(() => {
                    const lower = message.toLowerCase();

                    // Enhanced Mock Logic
                    if (lower.includes('hello') || lower.includes('hi')) {
                        return resolve("Greetings, explorer! I am ready to discuss the universe. Try asking about 'Mars', 'Black Holes', or 'Quantum'.");
                    }
                    if (lower.includes('cosmos')) {
                        return resolve("Cosmos Connect is a platform designed to make the universe accessible to everyone.");
                    }
                    if (lower.includes('mars')) {
                        return resolve("Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System. It is often called the 'Red Planet' due to iron oxide on its surface.");
                    }
                    if (lower.includes('black hole')) {
                        return resolve("A black hole is a region of spacetime where gravity is so strong that nothing—no particles or even electromagnetic radiation such as light—can escape from it.");
                    }
                    if (lower.includes('moon')) {
                        return resolve("The Moon is Earth's only natural satellite. It is the fifth largest satellite in the Solar System and the largest among planetary satellites relative to the size of the planet that it orbits.");
                    }
                    if (lower.includes('quantum')) {
                        return resolve("Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles.");
                    }
                    if (lower.includes('simplify')) {
                        return resolve("I can simplify complex topics! Try using the 'Simplify' button on a post to see me in action.");
                    }

                    resolve("I am in simulated mode. I can answer questions about 'Mars', 'Moon', 'Black Holes', and more. To unlock my full potential for ANY question, please add a Google Gemini API key in the settings.");
                }, 800);
            });
        }

        // 2. Real AI Mode (Gemini API)
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: message }] }]
                })
            });

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error.message);
            }

            return data.candidates[0].content.parts[0].text;
        } catch (error) {
            console.error("AI Error:", error);
            return "I lost connection to the stars... (Check your API Key)";
        }
    },

    async simplify(text) {
        const apiKey = this.getKey();

        // 1. Mock Mode
        if (!apiKey) {
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve("SIMULATED SIMPLIFICATION: " + text.substring(0, 50) + "... (Add API Key for real results)");
                }, 1000);
            });
        }

        // 2. Real AI Mode
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: `Simplify this text for a general audience: "${text}"` }] }]
                })
            });

            const data = await response.json();
            if (data.error) throw new Error(data.error.message);

            return data.candidates[0].content.parts[0].text;
        } catch (error) {
            return "Could not simplify at this time.";
        }
    }
};
