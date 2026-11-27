import { getParkData, getInfoLinks, getParkAlerts, getParkActivities, getParkVisitors } from "./parkService.mjs";
import { parkAlertsTemplate, parkVisitorCenterTemplate, parkActivitiesTemplate } from "./templates.mjs";
import { setHeaderFooter } from "./setHeaderFooter.mjs";
import "../css/style.css"; // we can do this type of import because we are using Vite
import "../css/conditions.css";

function setPageMeta(info) {
  document.title = info.fullName;

  const disclaimer = document.querySelector(".disclaimer > a");
  disclaimer.href = info.url;
  disclaimer.textContent = info.fullName;
}

function setParkIntro(data) {
  const parkInfoContainer = document.querySelector(".intro");
  parkInfoContainer.innerHTML = `
  <h1 class="intro__title">Current Conditions</h1>
  <p class="intro__description">${data.description}</p>`;
}

function setAlerts(alerts) {
  const alertsContainer = document.querySelector("#alerts");
  if (alerts.length > 0) {
    alertsContainer.innerHTML = `
    <ul>${alerts.map(parkAlertsTemplate).join("")}</ul>`;
  } else {
    alertsContainer.innerHTML = "<p>No current alerts.</p>";
  }
}

function setVisitors(visitors) {
  const visitorsContainer = document.querySelector("#visitors");
  if (visitors.length > 0) {
    // arriving from the home page "Visitor Centers" card opens the list
    const fromCard = window.location.hash === "#visitors";
    visitorsContainer.innerHTML = `
    <h2>Visitor Services</h2>
    <details class="visitor-center"${fromCard ? " open" : ""}>
    <summary>Visitor Centers</summary>
    <ul>${visitors.map(parkVisitorCenterTemplate).join("")}</ul>
    </details>`;
    // the section is filled in after the page loads, so scroll to it ourselves
    if (fromCard) visitorsContainer.scrollIntoView();
  } else {
    visitorsContainer.innerHTML = "<p>No current visitor centers.</p>";
  }
}

function setActivities(activities) {
  const activitiesContainer = document.querySelector("#activities");
  if (activities.length > 0) {
    activitiesContainer.innerHTML = `
    <h2>Activities</h2>
    <details class="activities">
    <summary>All Activities</summary>
      <ul>${activities.map(parkActivitiesTemplate).join("")}</ul>
    </details>`;
  } else {
    activitiesContainer.innerHTML = "<p>No current activities.</p>";
  }
}

async function init() {
  const parkData = await getParkData();
  const alerts = await getParkAlerts();
  const visitors = await getParkVisitors();
  const activities = await getParkActivities();
  const links = getInfoLinks(parkData);

  setPageMeta(parkData);
  setHeaderFooter(parkData);
  setParkIntro(parkData);
  setAlerts(alerts);
  setVisitors(visitors);
  setActivities(activities);
}

init();