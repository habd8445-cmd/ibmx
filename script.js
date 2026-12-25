const recommendations = {
    beach: [
        { name: "Bora Bora Beach", desc: "Crystal clear turquoise waters and overwater bungalows.", img: "https://unsplash.com" },
        { name: "Maldives Beach", desc: "White sandy beaches and vibrant coral reefs.", img: "https://unsplash.com" }
    ],
    temple: [
        { name: "Angkor Wat, Cambodia", desc: "The largest religious monument in the world.", img: "https://unsplash.com" },
        { name: "Kinkaku-ji, Japan", desc: "The famous Golden Pavilion Zen Buddhist temple in Kyoto.", img: "https://unsplash.com" }
    ],
    country: [
        { name: "Italy - Rome", desc: "Explore historic ruins, art, and world-famous cuisine.", img: "https://unsplash.com" },
        { name: "Egypt - Giza", desc: "Witness the ancient Pyramids and rich cultural heritage.", img: "https://unsplash.com" }
    ]
};

function searchRecommendations() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const container = document.getElementById('resultsContainer');
    container.innerHTML = '';

    let items = [];
    if (query.includes('beach')) items = recommendations.beach;
    else if (query.includes('temple')) items = recommendations.temple;
    else if (query.includes('country') || query.includes('italy') || query.includes('egypt')) items = recommendations.country;
    else {
        container.innerHTML = '<p>Please search for: <b>beach</b>, <b>temple</b>, or <b>country</b>.</p>';
        return;
    }

    items.forEach(item => {
        container.innerHTML += `
            <div class="card">
                <img src="${item.img}" alt="${item.name}">
                <div class="card-body">
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                </div>
            </div>
        `;
    });
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('resultsContainer').innerHTML = '';
}
