const recommendations = {
    beach: [
        { 
            name: "Bora Bora Beach", 
            desc: "Crystal clear turquoise waters and overwater bungalows.", 
            img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop"
        },
        { 
            name: "Maldives Beach", 
            desc: "White sandy beaches and vibrant coral reefs.", 
            img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop"
        }
    ],
    temple: [
        { 
            name: "Angkor Wat, Cambodia", 
            desc: "The largest religious monument in the world.", 
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Angkor-Wat-from-the-air.JPG/1280px-Angkor-Wat-from-the-air.JPG"
        },
        { 
            name: "Kinkaku-ji, Japan", 
            desc: "The famous Golden Pavilion Zen Buddhist temple in Kyoto.", 
            img: "https://upload.wikimedia.org/wikipedia/commons/5/55/Kyoto_Rokuon-ji_Kinkaku_01.jpg"
        }
    ],
    country: [
        { 
            name: "Italy - Rome", 
            desc: "Explore historic ruins, art, and world-famous cuisine.", 
            img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800&auto=format&fit=crop"
        },
        { 
            name: "Egypt - Giza", 
            desc: "Witness the ancient Pyramids and rich cultural heritage.", 
            img: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kheops-Pyramid.jpg"
        }
    ]
};

function searchRecommendations() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const container = document.getElementById('resultsContainer');
    container.innerHTML = '';

    let items = [];
    if (query.includes('beach')) {
        items = recommendations.beach;
    } else if (query.includes('temple')) {
        items = recommendations.temple;
    } else if (query.includes('country') || query.includes('italy') || query.includes('egypt')) {
        items = recommendations.country;
    } else {
        container.innerHTML = '<p>Please search for: <b>beach</b>, <b>temple</b>, or <b>country</b>.</p>';
        return;
    }

    container.innerHTML = items.map(item => `
        <div class="card">
            <img src="${item.img}" alt="${item.name}" loading="lazy" style="width:100%; height:220px; object-fit:cover;">
            <div class="card-body">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
            </div>
        </div>
    `).join('');
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('resultsContainer').innerHTML = '';
}