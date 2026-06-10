const initialEvents = [
  {
    id: 1,
    name: "Tech Summit 2029",
    date: "2029-09-15",
    description: "A premier gathering of technology leaders discussing AI, cloud computing, and the future of digital innovation."
  },
  {
    id: 2,
    name: "International Food Festival",
    date: "2026-10-05",
    description: "Celebrate global cuisines with live cooking demonstrations, tastings, and cultural performances from around the world."
  },
  {
    id: 3,
    name: "Annual Science Olympiad",
    date: "2027-11-20",
    description: "A competitive event where students showcase their scientific knowledge and problem-solving skills across multiple disciplines."
  },
  {
    id: 4,
    name: "Startup Pitch Night",
    date: "2013-08-28",
    description: "Entrepreneurs pitch their innovative ideas to investors and industry mentors in a fast-paced, exciting evening."
  },
  {
    id: 5,
    name: "Music Concert",
    date: "2028-05-10",
    description: "An evening of classical and folk music celebrating the rich cultural heritage of the region."
  }
];
 
let events = [...initialEvents];
let searchQuery = "";
 
function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}
 
function formatDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
 
function isPast(dateStr) {
  return dateStr < getTodayStr();
}
 
function sortEvents(arr) {
  return [...arr].sort((a, b) => a.date.localeCompare(b.date));
}
 
function escapeHTML(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}
 
function renderEvents() {
  const list     = document.getElementById("eventList");
  const noResult = document.getElementById("noResults");
  const counter  = document.getElementById("eventCount");
 
  list.innerHTML = "";
 
  const query = searchQuery.toLowerCase().trim();
  const sorted = sortEvents(events);
 
  const filtered = query
    ? sorted.filter(ev =>
        ev.name.toLowerCase().includes(query) ||
        ev.date.includes(query) ||
        formatDate(ev.date).toLowerCase().includes(query)
      )
    : sorted;
 
  counter.textContent = `${events.length} event${events.length !== 1 ? "s" : ""}`;
 
  if (filtered.length === 0) {
    noResult.classList.remove("hidden");
    return;
  }
 
  noResult.classList.add("hidden");
 
  filtered.forEach(ev => {
    const past = isPast(ev.date);
    const card = document.createElement("article");
    card.classList.add("event-card");
    if (past) card.classList.add("past");
 
    card.innerHTML = `
      <span class="card-badge ${past ? "past" : "upcoming"}">
        ${past ? "Past" : "Upcoming"}
      </span>
      <h3 class="card-name">${escapeHTML(ev.name)}</h3>
      <p class="card-date">${formatDate(ev.date)}</p>
      <p class="card-desc">${escapeHTML(ev.description)}</p>
      <button class="btn-delete" onclick="deleteEvent(${ev.id})">
        ✕ Delete
      </button>
    `;
 
    list.appendChild(card);
  });
}
 
function addEvent() {
  const nameInput = document.getElementById("eventName");
  const dateInput = document.getElementById("eventDate");
  const descInput = document.getElementById("eventDesc");
  const warning   = document.getElementById("formWarning");
 
  const name = nameInput.value.trim();
  const date = dateInput.value.trim();
  const desc = descInput.value.trim();
 
  if (!name || !date || !desc) {
    warning.classList.remove("hidden");
    return;
  }
 
  warning.classList.add("hidden");
 
  const newEvent = {
    id: Date.now(),
    name,
    date,
    description: desc
  };
 
  events.push(newEvent);
 
  nameInput.value = "";
  dateInput.value = "";
  descInput.value = "";
 
  renderEvents();
 
  document.querySelector(".events-section").scrollIntoView({ behavior: "smooth", block: "start" });
}
 
function deleteEvent(id) {
  events = events.filter(ev => ev.id !== id);
  renderEvents();
}
 
document.addEventListener("DOMContentLoaded", function () {

  document.getElementById("footerYear").textContent = new Date().getFullYear();
 
  document.getElementById("searchInput").addEventListener("input", function () {
    searchQuery = this.value;
    renderEvents();
  });
 
  document.addEventListener("keydown", function (e) {
    if (
      e.key === "Enter" &&
      ["eventName", "eventDate", "eventDesc"].includes(document.activeElement.id)
    ) {
      addEvent();
    }
  });
 
  // Initial render
  renderEvents();
 
});