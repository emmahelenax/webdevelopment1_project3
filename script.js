const result = document.querySelector("#result");
const dropdown = document.querySelector("#characterSelect");

let characters = [];
let raceChart;

// Load characters when the page opens
window.addEventListener("load", getCharacters);

// Show character info when user selects one
dropdown.addEventListener("change", showCharacter);

async function getCharacters() {
    // Reset dropdown
    dropdown.innerHTML =
        '<option value="">Select a character...</option>';

    const response = await fetch(
        "https://the-one-api.dev/v2/character",
        {
            headers: {
                Authorization: "Bearer NpPRY29pWMO1NIXoMZUs"
            }
        }
    );

    const data = await response.json();

    console.log(data);

    // Save all characters
    characters = data.docs;

    createRaceChart();

    // Add character names to dropdown
    characters.forEach(character => {
        const option = document.createElement("option");

        option.value = character._id;
        option.textContent = character.name;

        dropdown.appendChild(option);
    });
}

function showCharacter() {
    const selectedId = dropdown.value;

    const character = characters.find(
        character => character._id === selectedId
    );

    if (!character) {
        return;
    }

    result.innerHTML = `
        <h2>${character.name}</h2>
        <p><strong>Race:</strong> ${character.race || "Unknown"}</p>
        <p><strong>Gender:</strong> ${character.gender || "Unknown"}</p>
        <p><strong>Realm:</strong> ${character.realm || "Unknown"}</p>
        <p><strong>Birth:</strong> ${character.birth || "Unknown"}</p>
    `;
}

// Functionality to the chart

function createRaceChart() {

    const raceCounts = {};

    const allowedRaces = [
        "Human",
        "Elf",
        "Dwarf",
        "Hobbit",
        "Orc",
        "Maiar",
        "Ent",
        "Dragon"
    ];

    // Cleaning up the amount of races to make the chart look better
    characters.forEach(character => {

        let race = character.race?.trim() || "Unknown";

        race = race.toLowerCase();

        if (race.includes("orc")) {
            race = "Orc";
        }
        else if (race.includes("elf")) {
            race = "Elf";
        }
        else if (race === "man" || race.includes("human")) {
            race = "Human";
        }
        else if (race.includes("dwarf")) {
            race = "Dwarf";
        }
        else if (race.includes("hobbit")) {
            race = "Hobbit";
        }
        else if (race.includes("maiar")) {
            race = "Maiar";
        }
        else if (race.includes("ent")) {
            race = "Ent";
        }
        else if (race.includes("dragon")) {
            race = "Dragon";
        }

        if (!allowedRaces.includes(race)) {
            race = "Other";
        }

        raceCounts[race] = (raceCounts[race] || 0) + 1;
    });

    const sortedEntries = Object.entries(raceCounts)
        .sort((a, b) => b[1] - a[1]);

    const labels = sortedEntries.map(entry => entry[0]);
    const data = sortedEntries.map(entry => entry[1]);

    const ctx = document.getElementById("raceChart");

    raceChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    "#80581b",
                    "#4a4c34",
                    "#5c331f",
                    "#2f1c1e",
                    "#232927",
                    "#88715b",
                    "#6B8E23",
                    "#556B2F",
                    "#A0522D"
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}