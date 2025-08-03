document.getElementById('travel-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const from = document.getElementById('from').value.trim();
  const to = document.getElementById('to').value.trim();
  const dates = document.getElementById('dates').value.trim();
  const interests = document.getElementById('interests').value.split(',').map(i => i.trim());
  const budget = document.getElementById('budget').value.trim();

  const responseBox = document.querySelector('.card-container');
  responseBox.innerHTML = ''; // clear previous results

  try {
    const res = await fetch('/itinerary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, dates, interests, budget })
    });

    const data = await res.json();

    if (data.error) {
      responseBox.innerHTML = `<div class="card"><h3>❌ Error</h3><p>${data.details || data.error}</p></div>`;
      return;
    }

    // ✅ Weather Card
    const weather = data.weather;
    if (weather) {
      const weatherCard = document.createElement('div');
      weatherCard.className = 'card weather';
      weatherCard.innerHTML = `
        <h3>🌦 Weather in ${weather.name}</h3>
        <p><strong>Condition:</strong> ${weather.weather[0].description}</p>
        <p><strong>Temperature:</strong> ${weather.main.temp}°C</p>
        <p><strong>Humidity:</strong> ${weather.main.humidity}%</p>
        <p><strong>Wind:</strong> ${weather.wind.speed} m/s</p>
      `;
      responseBox.appendChild(weatherCard);
    }

    // ✅ AI-generated Itinerary Card
    const itineraryText = data?.choices?.[0]?.message?.content || "No itinerary generated.";
    const aiCard = document.createElement('div');
    aiCard.className = 'card plan';
    aiCard.innerHTML = `
      <h3>📋 AI-Powered Itinerary</h3>
      <pre style="white-space: pre-wrap; font-size: 1rem;">${itineraryText}</pre>
    `;
    responseBox.appendChild(aiCard);

  } catch (err) {
    console.error("❌ Error:", err);
    responseBox.innerHTML = `<div class="card"><h3>Server Error</h3><p>Could not fetch travel plan.</p></div>`;
  }
});
