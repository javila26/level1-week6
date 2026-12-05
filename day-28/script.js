const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");
const activities = [
  { title: "Reading circle", topic: "Stories", minutes: 45 },
  { title: "Drawing studio", topic: "Art", minutes: 60 },
  { title: "Garden club", topic: "Nature", minutes: 30 },
];

function findActivities(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const activity of items) {
    if (activity.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(activity);
    }
  }

  return matches;
}

function renderActivities(items) {
  activityList.replaceChildren();

  for (const activity of items) {
    const listItem = document.createElement("li");
    listItem.textContent = activity.title + " — " + activity.topic + ", " + activity.minutes + " minutes";
    activityList.append(listItem);
  }

  resultStatus.textContent = "Activities found: " + items.length;
}

function handleSearchSubmit(event) {
  event.preventDefault();
  const matches = findActivities(activities, searchInput.value);
  renderActivities(matches);
}

searchForm.addEventListener("submit", handleSearchSubmit);
renderActivities(activities);
