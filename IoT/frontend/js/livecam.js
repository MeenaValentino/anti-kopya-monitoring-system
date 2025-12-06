document.addEventListener("DOMContentLoaded", () => {
    const hash = window.location.hash;
    const roomId = hash.replace("#room=", "");
    renderRoom(roomId);
});

// ROOM CONFIG
const ROOMS = {
    101: { name: "Exam Hall Alpha", live: true },
    102: { name: "Lab Beta", live: false }
};

function renderRoom(roomId) {
    const room = ROOMS[roomId];
    const container = document.getElementById("content");

    if (!room) {
        container.innerHTML = `<h1 class="text-red-500 text-3xl font-bold">Invalid Room ID</h1>`;
        return;
    }

    // ------------------ LIVE ROOM (Room 101) ------------------
    if (room.live) {
        container.innerHTML = `
            <button onclick="window.location.href='navigate.html'"
                class="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl mb-4">
                &larr; Back to Gallery
            </button>

            <h1 class="text-3xl font-extrabold mb-4 text-indigo-400">${room.name} — LIVE MONITORING (Room ${roomId})</h1>

            <div class="flex flex-col lg:flex-row gap-6">

                <!-- VIDEO FEED -->
                <div class="lg:w-2/3">
                    <div class="relative border border-gray-700 rounded-xl overflow-hidden">
                        <video id="live-video" autoplay muted playsinline class="w-full h-full object-cover"></video>
                        <div id="motion-alert" class="absolute inset-0 bg-red-700/40 opacity-0 flex items-center justify-center text-3xl font-bold text-white">
                            ⚠ SUSPICIOUS MOVEMENT DETECTED ⚠
                        </div>
                    </div>

                    <p class="mt-3 text-gray-400">Motion Level: <span id="motion-value" class="text-indigo-400 font-bold">0</span></p>

                    <canvas id="motion-canvas" class="hidden"></canvas>
                    <canvas id="last-frame" class="hidden"></canvas>
                </div>

                <!-- LOGS & SCREENSHOTS -->
                <div class="lg:w-1/3 bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700">
                    <h2 class="text-xl font-bold mb-2 text-red-400">Incident Log</h2>
                    <div id="log-container" class="h-60 overflow-y-auto space-y-3"></div>

                    <h2 class="text-xl font-bold mt-4 mb-2 text-gray-300">Captured Screenshots</h2>
                    <div id="screenshot-gallery" class="grid grid-cols-2 gap-2"></div>
                </div>

            </div>

            <!-- Screenshot Modal -->
            <div id="modal" class="hidden fixed inset-0 bg-black/60 flex items-center justify-center">
                <img id="modal-img" class="max-w-xl rounded-xl shadow-2xl border border-red-500">
            </div>
        `;

        startMotionDetection();
        return;
    }

    // ------------------ OFFLINE ROOM (Room 102) ------------------
    container.innerHTML = `
        <button onclick="window.location.href='navigate.html'"
            class="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl mb-4">
            &larr; Back to Gallery
        </button>

        <h1 class="text-3xl font-extrabold mb-4 text-gray-300">${room.name} — OFFLINE (Room ${roomId})</h1>

        <div class="bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700 text-center">
            <img src="https://placehold.co/600x350/374151/ffffff?text=No+Camera+Connected"
                 class="mx-auto rounded-lg mb-4">
            <p class="text-gray-400">This room is simulated for system scalability. No live camera is assigned here.</p>
        </div>
    `;
}

// ========================= MOTION DETECTION =========================

let lastImage = null;
let debounceTime = 0;

function startMotionDetection() {
    const video = document.getElementById("live-video");
    const motionCanvas = document.getElementById("motion-canvas");
    const lastCanvas = document.getElementById("last-frame");
    const alert = document.getElementById("motion-alert");
    const logContainer = document.getElementById("log-container");
    const gallery = document.getElementById("screenshot-gallery");

    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
        video.srcObject = stream;
    });

    video.addEventListener("loadeddata", () => {
        motionCanvas.width = lastCanvas.width = video.videoWidth;
        motionCanvas.height = lastCanvas.height = video.videoHeight;

        const ctxCurrent = motionCanvas.getContext("2d");
        const ctxLast = lastCanvas.getContext("2d");

        setInterval(() => {
            ctxCurrent.drawImage(video, 0, 0);

            if (!lastImage) {
                lastImage = ctxCurrent.getImageData(0, 0, video.videoWidth, video.videoHeight);
                ctxLast.putImageData(lastImage, 0, 0);
                return;
            }

            const current = ctxCurrent.getImageData(0, 0, video.videoWidth, video.videoHeight);
            const diff = frameDifference(current.data, lastImage.data);

            document.getElementById("motion-value").textContent = diff;

            if (diff > 15000) {
                alert.style.opacity = "1";

                if (Date.now() - debounceTime > 4000) {
                    debounceTime = Date.now();

                    const screenshot = motionCanvas.toDataURL();

                    // Add log entry
                    const logEntry = document.createElement("div");
                    logEntry.className = "bg-red-900/40 p-3 rounded border border-red-700";
                    logEntry.innerHTML = `
                        <p class="text-red-300 font-bold">Suspicious Movement Detected</p>
                        <p class="text-gray-400 text-sm">${new Date().toLocaleTimeString()}</p>
                    `;
                    logContainer.prepend(logEntry);

                    // Add screenshot thumbnail
                    const img = document.createElement("img");
                    img.src = screenshot;
                    img.className = "rounded-lg border border-red-500 cursor-pointer";
                    img.onclick = () => openModal(screenshot);
                    gallery.prepend(img);
                }

            } else {
                alert.style.opacity = "0";
            }

            lastImage = current;
            ctxLast.putImageData(current, 0, 0);
        }, 120);
    });
}

function frameDifference(current, last) {
    let diff = 0;
    for (let i = 0; i < current.length; i += 4) {
        const delta =
            Math.abs(current[i] - last[i]) +
            Math.abs(current[i + 1] - last[i + 1]) +
            Math.abs(current[i + 2] - last[i + 2]);
        if (delta > 70) diff++;
    }
    return diff;
}

function openModal(src) {
    const modal = document.getElementById("modal");
    const img = document.getElementById("modal-img");
    img.src = src;
    modal.classList.remove("hidden");

    modal.onclick = () => modal.classList.add("hidden");
}
