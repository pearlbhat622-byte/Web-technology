// GET DATE AND TIME ELEMENTS
const dateElement = document.getElementById("currentDate");
const timeElement = document.getElementById("currentTime");

// UPDATE DATE AND TIME
function updateDateTime() {

    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    dateElement.textContent = date;
    timeElement.textContent = time;
}

// UPDATE EVERY SECOND
updateDateTime();
setInterval(updateDateTime, 1000);