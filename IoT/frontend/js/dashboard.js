/*******************************************************************************
 *  Anti-Kopya Dashboard - FINAL VERSION
 *  - Reads alerts from Firebase
 *  - Displays real-time events
 *  - Shows snapshot preview
 *  - Zoom modal
 *  - Status badge
 *  - Auto-trims old logs
 ******************************************************************************/

// Firebase reference
const eventsRef = firebase.database().ref("events");

// UI elements
const alertsContainer = document.getElementById("alerts-container");
const snapshotImg = document.getElementById("snapshot-img");

// Status badge (insert dynamically)
let statusBadge;

document.addEventListener("DOMContentLoaded", () => {
    statusBadge = document.createElement("div");
    statusBadge.className =
        "fixed top-6 right-6 bg-yellow-600 text-white px-4 py-2 rounded-xl shadow-xl text-sm font-semibold";
    statusBadge.textContent = "LISTENING...";
    document.body.appendChild(statusBadge);
});

// Realtime listener
eventsRef.on("child_added", (snapshot) => {
    const event = snapshot.val();
    updateStatus("ONLINE");

    addAlert(event);
    updateSnapshot(event.snapshot);
});

// Handle no data
eventsRef.on("value", (snap) => {
    if (!snap.exists()) updateStatus("OFFLINE");
});

// ---------------- STATUS BADGE ----------------
function updateStatus(state) {
    if (!statusBadge) return;

    if (state === "ONLINE") {
        statusBadge.textContent = "ONLINE ✔";
        statusBadge.className =
            "fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-xl shadow-xl text-sm font-semibold";
    } else {
        statusBadge.textContent = "OFFLINE ✖";
        statusBadge.className =
            "fixed top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-xl shadow-xl text-sm font-semibold";
    }
}

// ---------------- ADD ALERT CARD ----------------
function addAlert(event) {
    const placeholder = alertsContainer.querySelector("p");
    if (placeholder) placeholder.remove();

    const card = document.createElement("div");
    card.className =
        "p-4 bg-red-900/40 rounded-lg border border-red-700 shadow animate-fadeIn";

    card.innerHTML = `
        <h3 class="font-bold text-red-300 text-lg">
            🚨 Suspicious Movement Detected
        </h3>

        <p class="text-gray-300 text-sm mt-1">
            <strong>Confidence:</strong> ${(event.confidence * 100).toFixed(1)}%
        </p>

        <p class="text-gray-400 text-xs mt-1">
            ${formatTimestamp(event.timestamp)}
        </p>
    `;

    alertsContainer.prepend(card);
    trimOldAlerts();
}

// ---------------- UPDATE SNAPSHOT ----------------
function updateSnapshot(img) {
    if (!img) return;
    snapshotImg.src = img;
}

// ---------------- FORMAT TIMESTAMP ----------------
function formatTimestamp(ts) {
    const date = new Date(ts * 1000);
    return `${date.toLocaleDateString()} • ${date.toLocaleTimeString()}`;
}

// ---------------- TRIM OLD ALERTS ----------------
function trimOldAlerts() {
    const cards = alertsContainer.querySelectorAll("div");
    if (cards.length > 40) cards[cards.length - 1].remove();
}

// ======================================================================
// SIMULATION MODE (REMOVE THIS BLOCK WHEN PI IS CONNECTED)
// ======================================================================
setInterval(() => {
    const fakeEvent = {
        event_type: "suspicious_movement",
        confidence: Math.random(),
        timestamp: Math.floor(Date.now() / 1000),
        snapshot: "https://placehold.co/600x400/ef4444/ffffff?text=Simulated+Snapshot"
    };

    updateStatus("ONLINE");
    addAlert(fakeEvent);
    updateSnapshot(fakeEvent.snapshot);
}, 7000);
// ======================================================================
