import { getParkData, getParkVisitorCenterDetails } from "./parkService.mjs";
import { setHeaderFooter } from "./setHeaderFooter.mjs";
import {
  vcTitleTemplate,
  vcInfoTemplate,
  listTemplate,
  vcImageTemplate,
  vcAmenityTemplate,
  vcDetailsTemplate,
  vcAddressesListTemplate,
  vcDirectionsTemplate,
  vcContactsTemplate,
  vcHoursTemplate
} from "./templates.mjs";
import "../css/style.css";
import "../css/visitor-center.css";

function getParam(param) {
  const paramString = window.location.search;
  const params = new URLSearchParams(paramString);
  return params.get(param);
}

function setPageMeta(info) {
  const disclaimer = document.querySelector(".disclaimer > a");
  disclaimer.href = info.url;
  disclaimer.textContent = info.fullName;
}

function buildPage(vc) {
  document.title = `${vc.name} | Yellowstone National Park`;

  document.querySelector(".vc-name").insertAdjacentHTML("afterbegin", vcTitleTemplate(vc.name));
  document.querySelector(".vc-info").insertAdjacentHTML("afterbegin", vcInfoTemplate(vc));

  // accordions
  const amenities = vc.amenities?.length
    ? listTemplate(vc.amenities, vcAmenityTemplate)
    : "<p>No amenities listed.</p>";
  const detailsHTML = [
    vcDetailsTemplate("vcAddresses", "Addresses", "heading-icon_map-pin", vcAddressesListTemplate(vc.addresses)),
    vcDetailsTemplate("vcDirections", "Directions", "directions", vcDirectionsTemplate(vc.directionsInfo)),
    vcDetailsTemplate("vcAmenities", "Amenities", "heading-icon_info", amenities),
    vcDetailsTemplate("vcContact", "Contact Information", "phone", vcContactsTemplate(vc.contacts)),
    vcDetailsTemplate("vcHours", "Hours &amp; Seasons", "heading-icon_clock", vcHoursTemplate(vc.operatingHours))
  ].join("");
  document.querySelector(".vc-details-list").insertAdjacentHTML("beforeend", detailsHTML);

  // gallery
  const gallery = document.querySelector(".vc-gallery");
  if (vc.images?.length) {
    gallery.insertAdjacentHTML("beforeend", listTemplate(vc.images, vcImageTemplate));
  } else {
    gallery.insertAdjacentHTML("beforeend", "<p>No images available.</p>");
  }
}

function showNotFound() {
  document.querySelector("#main").innerHTML = `
    <h1 class="vc-name">Visitor center not found</h1>
    <p>Head back to <a href="conditions.html">Current Conditions</a> to pick a visitor center.</p>`;
}

async function init() {
  const parkData = await getParkData();
  setPageMeta(parkData);
  setHeaderFooter(parkData);

  const id = getParam("id");
  const vc = id ? await getParkVisitorCenterDetails(id) : null;
  if (vc) {
    buildPage(vc);
  } else {
    showNotFound();
  }
}

init();
