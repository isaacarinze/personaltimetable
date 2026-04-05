 const rows = document.querySelectorAll("#timetableBody tr");

const today = new Date().getDay();

const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

const currentDay = days[today];

rows.forEach(function(row) {
    const dayCell = row.cells[0].textContent.toLowerCase().trim();

    if (dayCell === currentDay) {
        row.classList.add("active-day");
    }
});

