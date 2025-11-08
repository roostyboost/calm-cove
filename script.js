async function getAIResponse(feeling) {
    try {
        document.getElementById('response').innerHTML = 'Waking the wise turtle... 🐢'; // Spinner
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer YOUR_OPENAI_KEY',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',  // Fast & free-ish
                messages: [{ role: 'user', content: `Act as a friendly turtle guide in Calm Cove. Kid feels ${feeling}. Suggest a short, calming ocean adventure. Keep it under 50 words, positive, simple, and fun for a 10-year-old.` }],
                max_tokens: 60,
                temperature: 0.7  // Creative but gentle
            })
        });
        if (!response.ok) throw new Error(`API error: ${response.status}`);
        const data = await response.json();
        return data.choices[0]?.message.content || 'Let\'s drift on gentle waves together. 🌊🐢';
    } catch (error) {
        console.error('AI hiccup:', error);  // Logs for us
        return 'Waves calming—breathe in, out, with me! 🌬️';
    }
}

// Button clicks (async for AI wait)
document.getElementById('happy').addEventListener('click', async function() {
    const msg = await getAIResponse('happy');
    document.getElementById('response').innerHTML = msg;
});
document.getElementById('worried').addEventListener('click', async function() {
    const msg = await getAIResponse('worried');
    document.getElementById('response').innerHTML = msg;
});
document.getElementById('overwhelmed').addEventListener('click', async function() {
    const msg = await getAIResponse('overwhelmed');
    document.getElementById('response').innerHTML = msg;
});
document.getElementById('breathe').addEventListener('click', function() {
    let isInhaling = true;
    let size = 24;
    const breatheInterval = setInterval(() => {
        if (isInhaling) {
            size += 4; // Grow for inhale (4 secs total)
            if (size >= 48) {
                isInhaling = false;
            }
        } else {
            size -= 4; // Shrink for exhale
            if (size <= 24) {
                clearInterval(breatheInterval); // End cycle
                isInhaling = true;
            }
        }
        this.style.fontSize = size + 'px';
        this.style.transform = `scale(${size / 24})`; // Bonus: Slight zoom
    }, 200); // 200ms steps for smooth
});
// Tracker setup
// Tracker setup
function initTracker() {
    let sessionCount = localStorage.getItem('sessions') || 0;
    document.getElementById('session-count').innerHTML = sessionCount;

    // Hook emotion buttons
    const emotionButtons = document.querySelectorAll('#happy, #worried, #overwhelmed');
    emotionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Star earned!'); // Temp test—remove after
            let currentCount = parseInt(localStorage.getItem('sessions') || 0) + 1; // Re-fetch & increment
            localStorage.setItem('sessions', currentCount);
            document.getElementById('session-count').innerHTML = currentCount;
        });
    });

    // Reset button
    document.getElementById('reset-tracker').addEventListener('click', () => {
        localStorage.setItem('sessions', 0);
        document.getElementById('session-count').innerHTML = 0;
    });
}

// Run after page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTracker);
} else {
    initTracker();
}