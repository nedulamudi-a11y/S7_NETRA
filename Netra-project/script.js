const rovers = [
    {
        id: "R-01",zone: "Library",status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
    {
        id: "R-02", zone: "Admin Block", status: "Online", battery: 78, temperature: 35, sonar: 95, speed: 0.9, distance: 1.8},
    {
        id: "R-03",zone: "R & D BLOCK",status: "Online", battery: 65,temperature: 38, sonar: 140, speed: 1.5,distance: 3.1 },
    {
        id: "R-04", zone: "Hotel Gate",  status: "Online",    battery: 84,    temperature: 33,      sonar: 120, speed: 1.1, distance: 2.0 },
    {
        id: "R-05", zone: "Library", status: "Online", battery: 48,temperature: 41, sonar: 75,  speed: 0.7, distance: 1.5  },
    {
        id: "R-06", zone: "Sports Area", status: "Online", battery: 89, temperature: 31, sonar: 160, speed: 1.2,  distance: 2.8
    }
];
// 2. GLOBAL VARIABLES

let selectedRover = rovers[0];
let historyData = [];


// 3. DISPLAY ALL ROVERS

function renderFleet() {

    // Get HTML table body
    const body =
        document.getElementById("fleet-body") ||
        document.getElementById("roverData");

    const searchInput =
        document.getElementById("rover-search") ||
        document.getElementById("searchInput");

    if (!body) {
        console.error("Fleet table body not found! Check its HTML ID.");
        return;
    }

    // Get search value
    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    // Clear previous rows
    body.innerHTML = "";

    // Filter and display rover information
    const filteredRovers = rovers.filter(rover =>
        rover.id.toLowerCase().includes(search) ||
        rover.zone.toLowerCase().includes(search)
    );

    filteredRovers.forEach(rover => {

        const row = document.createElement("tr");

        // Highlight selected rover
        if (rover.id === selectedRover.id) {
            row.classList.add("Select-row");
        }

        // Insert rover details
        row.innerHTML = `
            <td>${rover.id}</td>

            <td>${rover.zone}</td>

            <td>
                <span class="online-status">
                    ● ${rover.status}
                </span>
            </td>

            <td>${rover.battery}%</td>

            <td>${rover.temperature}°C</td>

            <td>${rover.sonar} cm</td>

            <td>${rover.speed.toFixed(1)} m/s</td>
        `;

        // Select rover on click
        row.addEventListener("click", function () {

            selectedRover = rover;

            renderFleet();

        });

        body.appendChild(row);

    });

    console.log("Rovers displayed:", filteredRovers.length);
}


// 4. UPDATE DASHBOARD

function updateDashboard() {

    // Count online rovers
    const online = rovers.filter(
        rover => rover.status === "Online"
    ).length;

    // Calculate average battery
    const averageBattery = rovers.reduce(
        (sum, rover) => sum + rover.battery,
        0
    ) / rovers.length;

    // Calculate total distance
    const totalDistance = rovers.reduce(
        (sum, rover) => sum + rover.distance,
        0
    );

    // Update dashboard values
    const onlineElement =
        document.getElementById("Online-count");

    const batteryElement =
        document.getElementById("average-battery");

    const distanceElement =
        document.getElementById("distance");

    if (onlineElement) {
        onlineElement.textContent =
            `${online}/${rovers.length}`;
    }

    if (batteryElement) {
        batteryElement.textContent =
            averageBattery.toFixed(0) + "%";
    }

    if (distanceElement) {
        distanceElement.textContent =
            totalDistance.toFixed(1) + " km";
    }

    // Render six rover rows
    renderFleet();
}


// 5. SEARCH FUNCTIONALITY

function setupSearch() {

    const searchInput =
        document.getElementById("rover-search") ||
        document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("input", renderFleet);
    }

}


// 6. LIVE CLOCK

function updateClock() {

    const clock = document.getElementById("clock");

    if (clock) {

        clock.textContent = new Date().toLocaleTimeString(
            "en-US",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );

    }

}


// 7. INITIALIZE DASHBOARD

document.addEventListener("DOMContentLoaded", function () {

    console.log("NETRA Dashboard Started");

    setupSearch();

    updateDashboard();

    updateClock();

    setInterval(updateClock, 1000);

});