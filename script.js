
const moodButtons = document.querySelectorAll(".vibe-card");
const recommendation = document.getElementById("recommendation");
const budgetSelect = document.getElementById("budget");
// Destination information
const destinations = {
    "Relaxing": [
        {
            name: "Goa",
            description: "Enjoy peaceful beaches and beautiful sunsets.",
            budget: "₹5,000 - ₹8,000",
            image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600"
        },
        {
            name: "Kerala",
            description: "Explore backwaters and green landscapes.",
            budget: "₹8,000 - ₹12,000",
            image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600"
        },
        {
            name: "Udaipur",
            description: "Discover beautiful lakes and peaceful views.",
            budget: "₹4,000 - ₹4,800",
            image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=600"
        }
    ],

    "Adventure": [
        {
            name: "Manali",
            description: "Enjoy mountain views and outdoor adventures.",
            budget: "₹6,000 - ₹8,000",
            image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600"
        },
        {
            name: "Rishikesh",
            description: "Explore river views and adventure activities.",
            budget: "₹4,000 - ₹4,800",
            image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=600"
        },
        {
            name: "Ladakh",
            description: "Experience dramatic mountain landscapes.",
            budget: "₹10,000 - ₹12,000",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        }
    ],

    "Nature": [
        {
            name: "Munnar",
            description: "Enjoy green tea gardens and fresh mountain air.",
            budget: "₹5,000 - ₹8,000",
            image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600"
        },
        {
            name: "Coorg",
            description: "Discover coffee plantations and green hills.",
            budget: "₹4,000 - ₹4,800",
            image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=600"
        },
        {
            name: "Shillong",
            description: "Explore beautiful hills and waterfalls.",
            budget: "₹8,000 - ₹11,000",
            image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600"
        }
    ],

    "City Explorer": [
        {
            name: "Mumbai",
            description: "Explore city life, beaches and famous places.",
            budget: "₹3,000 - ₹45,00",
            image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600"
        },
        {
            name: "Jaipur",
            description: "Discover forts, palaces and colourful markets.",
            budget: "₹5,000 - ₹8,000",
            image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600"
        },
        {
            name: "Delhi",
            description: "Explore history, monuments and food.",
            budget: "₹8,000 - ₹10,000",
            image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600"
        }
    ]
};

// Handle mood button clicks

// Store the last selected mood
let selectedMood = "";

// Display recommendations according to mood and budget
function showRecommendations(mood) {

    selectedMood = mood;

    const selectedBudget = budgetSelect.value;

    let places = destinations[mood];

    // Filter destinations using the complete budget range
    if (selectedBudget !== "any") {

        places = places.filter(function(place) {

            const budgetValues = place.budget.match(/\d[\d,]*/g);

            const minimumBudget = Number(
                budgetValues[0].replace(/,/g, "")
            );

            const maximumBudget = Number(
                budgetValues[1].replace(/,/g, "")
            );

            if (selectedBudget === "5000") {
                return maximumBudget < 5000;
            }

            if (selectedBudget === "8000") {
                return minimumBudget >= 5000 &&
                       maximumBudget <= 8000;
            }

            if (selectedBudget === "12000") {
                return minimumBudget >= 8000 &&
                       maximumBudget <= 12000;
            }

            return false;

        });

    }

    // Show a message if no destinations match
    if (places.length === 0) {

        recommendation.innerHTML = `
            <h3>No destinations found for this budget.</h3>
            <p>Try selecting another budget range.</p>
        `;

        return;
    }

    let cardsHTML = "";

    places.forEach(function(place) {

        cardsHTML += `
            <div class="recommendation-card">

                <img src="${place.image}" alt="${place.name}">

                <div class="card-info">
                    <h3>${place.name}</h3>

                    <p>${place.description}</p>

                    <p class="budget">
                        Estimated Budget: ${place.budget}
                    </p>

                    <button class="favorite-btn"
                        onclick="saveFavorite('${place.name}')">
                        ❤️ Add to Favourites
                    </button>
                </div>

            </div>
        `;

    });

    recommendation.innerHTML = `
        <h3>Perfect! Explore your ${mood} destinations</h3>

        <div class="recommendation-container">
            ${cardsHTML}
        </div>
    `;

}

// Handle mood button clicks
moodButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const mood = button.textContent.trim().replace(/^.*?\s/, "");

        showRecommendations(mood);

    });

});

// Update recommendations when budget changes
budgetSelect.addEventListener("change", function() {

    if (selectedMood !== "") {
        showRecommendations(selectedMood);
    }

});


// Save a destination to favourites
function saveFavorite(placeName) {

    let favorites = JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    if (!favorites.includes(placeName)) {

        favorites.push(placeName);

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );
        displayFavorites();

        alert(placeName + " added to your favourites!");

    } else {

        alert("This place is already in your favourites!");

    }
}


// Display saved favourite places
function displayFavorites() {

    let favorites = JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    const container = document.getElementById(
        "favorites-container"
    );

    if (favorites.length === 0) {
        container.innerHTML = "<p>No favourite places saved yet!</p>";
        return;
    }

    container.innerHTML = "";

    favorites.forEach(function(place) {

        container.innerHTML += `
            <div class="favorite-item">
                <h3>${place}</h3>

                <button onclick="removeFavorite('${place}')">
                    Remove
                </button>
            </div>
        `;

    });

}

// Remove a destination
function removeFavorite(placeName) {

    let favorites = JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    favorites = favorites.filter(function(place) {
        return place !== placeName;
    });

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    displayFavorites();

}

// Display favourites when website opens
displayFavorites();


// Generate a simple travel itinerary
function generateItinerary() {

    const destination = document.getElementById(
        "trip-destination"
    ).value;

    const days = Number(document.getElementById(
        "trip-days"
    ).value);

    const result = document.getElementById(
        "itinerary-result"
    );

    if (destination === "") {
        result.innerHTML = "<p>Please select a destination first.</p>";
        return;
    }

    const plans = {

        Goa: [
            "Day 1: Explore Baga Beach and enjoy the sunset.",
            "Day 2: Visit Fort Aguada and explore local markets.",
            "Day 3: Discover South Goa and enjoy peaceful beaches."
        ],

        Manali: [
            "Day 1: Explore Mall Road and nearby attractions.",
            "Day 2: Enjoy beautiful mountain views and local sightseeing.",
            "Day 3: Explore nearby valleys and local markets."
        ],

        Jaipur: [
            "Day 1: Visit Amber Fort and Hawa Mahal.",
            "Day 2: Explore City Palace and local markets.",
            "Day 3: Discover Jaipur's museums and cultural attractions."
        ],

        Kerala: [
            "Day 1: Explore beautiful backwaters.",
            "Day 2: Visit tea gardens and enjoy nature.",
            "Day 3: Discover local culture and nearby attractions."
        ],

        Mumbai: [
            "Day 1: Visit Gateway of India and Marine Drive.",
            "Day 2: Explore museums and famous markets.",
            "Day 3: Discover other city attractions."
        ],

        Rishikesh: [
            "Day 1: Explore the riverfront and famous bridges.",
            "Day 2: Visit temples and enjoy nature.",
            "Day 3: Explore local markets and nearby attractions."
        ],


    Udaipur: [
        "Day 1: Visit City Palace and Lake Pichola.",
        "Day 2: Explore Jagdish Temple and Saheliyon Ki Bari.",
        "Day 3: Enjoy local markets and cultural attractions."
    ],

    Shillong: [
        "Day 1: Explore Shillong town and Ward's Lake.",
        "Day 2: Visit Elephant Falls and nearby viewpoints.",
        "Day 3: Explore local markets and beautiful nature spots."
    ]


    };

    let itineraryHTML = `<h3>Your ${days}-Day Trip to ${destination}</h3>`;

    for (let i = 0; i < days; i++) {

        itineraryHTML += `
            <div class="itinerary-day">
                <p>${plans[destination][i]}</p>
            </div>
        `;

    }

    result.innerHTML = itineraryHTML;

}

// Search destinations


function searchDestinations() {
    const searchInput = document.getElementById("destination-search");
    const searchValue = searchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".destination-card");
    const message = document.getElementById("search-message");

    let visibleCount = 0;

    cards.forEach(function(card) {
        const destinationName =
            card.querySelector("h3").textContent.toLowerCase();

        if (destinationName.includes(searchValue)) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (searchValue === "") {
        message.textContent = "Showing all destinations.";
    } else if (visibleCount === 0) {
        message.textContent = "No destination found. Try another name.";
    } else {
        message.textContent = visibleCount + " destination(s) found.";
    }
    
}

document.getElementById("destination-search")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            searchDestinations();
        }
    });
