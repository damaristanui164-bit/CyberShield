
// Get the incident table
const table = document.querySelector("table");

// Get the incident rows
let incidents = [
    {
        title: "Suspicious Email",
        category: "Phishing",
        severity: "High",
        status: "Open"
    },
    {
        title: "Unknown Login",
        category: "Suspicious Login",
        severity: "Medium",
        status: "Resolved"
    }
];

// Display incidents
function displayIncidents() {
    table.innerHTML = `
        <tr>
            <th>Incident</th>
            <th>Category</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Action</th>
        </tr>
    `;

    incidents.forEach((incident, index) => {
        table.innerHTML += `
            <tr>
                <td>${incident.title}</td>
                <td>${incident.category}</td>
                <td>${incident.severity}</td>
                <td>${incident.status}</td>
                <td>
                    <button onclick="toggleStatus(${index})">
                        Change Status
                    </button>
                </td>
            </tr>
        `;
    });

    updateStats();
}

// Change incident status
function toggleStatus(index) {
    incidents[index].status =
        incidents[index].status === "Open"
        ? "Resolved"
        : "Open";

    saveIncidents();
    displayIncidents();
}

// Update dashboard statistics
function updateStats() {
    const total = incidents.length;

    const open = incidents.filter(
        item => item.status === "Open"
    ).length;

    const resolved = incidents.filter(
        item => item.status === "Resolved"
    ).length;

    const cards = document.querySelectorAll(".card p");

    cards[0].textContent = total;
    cards[1].textContent = open;
    cards[2].textContent = resolved;
}

// Save incidents in browser storage
function saveIncidents() {
    localStorage.setItem(
        "cyberIncidents",
        JSON.stringify(incidents)
    );
}

// Load saved incidents
function loadIncidents() {
    const saved = localStorage.getItem("cyberIncidents");

    if (saved) {
        incidents = JSON.parse(saved);
    } else {
        saveIncidents();
    }

    displayIncidents();
}

// Start the dashboard
loadIncidents();
alert("CyberShield JavaScript is connected!");