import { parkInfoTemplate } from "./parkService.mjs";
import spritePath from '../images/sprite.symbol.svg';

export function mediaCardTemplate(info) {
  return `<a href="${info.link}" class="media-card">
    <img src="${info.image}" alt="" class="media-card__image" />
    <div class="media-card__content">
      <h2 class="media-card__title">${info.name}</h2>
      <p class="media-card__description">${info.description}</p>
    </div>
  </a>`;
}

export function headerTemplate(info) {
  const [heroImage] = info.images;
  return `
  <a href="${info.url}">
    <img src="${heroImage.url}" alt="${heroImage.altText}" />
  </a>
  <div class="park-header__background__overlay">
    ${parkInfoTemplate(info)}
  </div>`;
}

function getMailingAddress(addresses) {
    const mailing = addresses.find(
        address => address.type === "Mailing"
    );

    return mailing;
}

function getVoicePhoneNumber(contacts) {
    const voice = contacts.phoneNumbers.find(
        phone => phone.type === "Voice"
    );

    return voice;
}

export function footerTemplate(info) {
  const mailingAddress = getMailingAddress(info.addresses);
  const voicePhoneNumber = getVoicePhoneNumber(info.contacts);
  return `
  <div class="footerContent">
  <h3>Contact Info</h3>
  <h4>Mailing Address: </h4>
  <div><p>${mailingAddress.line1}</p></div>
  <p>${mailingAddress.city}, ${mailingAddress.stateCode} ${mailingAddress.postalCode}</p>
  <h4>Phone: </h4>
  <p>${voicePhoneNumber.phoneNumber}</p>
  <p>&copy; ${new Date().getFullYear()} National Park Service. All rights reserved.</p>
  </div>
  `;
}

export function parkAlertsTemplate(alert) {
  let alertType = "";
  switch (alert.category) {
    case "Park Closure":
      alertType = "closure";
      break;
    default:
      alertType = alert.category.toLowerCase();
  }
  return `
  <li class="alert">
    <svg class="icon" focusable="false" aria-hidden="true">
      <use xlink:href="${spritePath}#alert-${alertType}"></use>
    </svg>
    <div>
      <h3 class="alert-${alertType}">${alert.title}</h3>
      <p>${alert.description}</p>
    </div>
  </li>`;
}

export function parkVisitorCenterTemplate(visitorCenter) {
  // some visitor centers have no address or phone listed
  const address = visitorCenter.addresses?.[0];
  const phone = visitorCenter.contacts?.phoneNumbers?.[0];
  return `
  <li class="visitor-center__list">
      <h4><a href="visitor-center.html?id=${visitorCenter.id}">${visitorCenter.name}</a></h4>
      <p>${visitorCenter.description}</p>
      <p><strong>Address:</strong> ${address ? `${address.line1}, ${address.city}, ${address.stateCode} ${address.postalCode}` : "Not available"}</p>
      <p><strong>Phone:</strong> ${phone ? phone.phoneNumber : "Not available"}</p>
  </li>`;
}

export function parkActivitiesTemplate(activity) {
  return `<li class="activity">${activity.name}</li>`;
}
/* ---------- Visitor center detail page ---------- */

function iconTemplate(iconId) {
  return `<svg class="icon" role="presentation" focusable="false">
    <use xlink:href="${spritePath}#${iconId}"></use>
  </svg>`;
}

export function vcTitleTemplate(text) {
  return `${iconTemplate("ranger-station")} ${text}`;
}

export function vcInfoTemplate(data) {
  const image = data.images?.[0];
  const figure = image
    ? `<figure>
        <img src="${image.url}" alt="${image.altText}" />
        <figcaption>${image.caption} <span>${image.credit}</span></figcaption>
      </figure>`
    : "";
  return `${figure}<p>${data.description}</p>`;
}

// generic list builder: the caller decides what goes inside each <li>
export function listTemplate(data, contentTemplate) {
  const html = data.map(contentTemplate);
  return `<ul>${html.join("")}</ul>`;
}

export function vcImageTemplate(data) {
  return `<li><img src="${data.url}" alt="${data.altText}" loading="lazy" /></li>`;
}

export function vcAmenityTemplate(data) {
  return `<li>${data}</li>`;
}

// reusable accordion box; sharing name="vc-details" means only one can be open at a time
export function vcDetailsTemplate(elementId, summaryText, iconId, content) {
  return `<details name="vc-details" id="${elementId}">
    <summary>${iconTemplate(iconId)} ${summaryText}</summary>
    <div class="vc-details__content">${content}</div>
  </details>`;
}

export function vcAddressTemplate(address) {
  const lines = [address.line1, address.line2, address.line3]
    .filter((line) => line)
    .join("<br>");
  return `<section class="vc-address">
    <h3>${address.type} Address</h3>
    <address>
      ${lines}<br>
      ${address.city}, ${address.stateCode} ${address.postalCode}
    </address>
  </section>`;
}

export function vcAddressesListTemplate(addresses) {
  if (!addresses?.length) return "<p>No address listed.</p>";
  return addresses.map(vcAddressTemplate).join("");
}

export function vcDirectionsTemplate(directions) {
  return `<p>${directions || "No directions listed."}</p>`;
}

export function vcContactsTemplate(contacts) {
  // most centers only have one of each, so just use the first
  const email = contacts?.emailAddresses?.[0]?.emailAddress;
  const phone = contacts?.phoneNumbers?.[0]?.phoneNumber;
  return `<section class="vc-contact">
    <h3>Email Address</h3>
    <p>${email ? `<a href="mailto:${email}">${email}</a>` : "Not available"}</p>
    <h3>Phone Number</h3>
    <p>${phone ? `<a href="tel:+1${phone.replace(/\D/g, "")}">${phone}</a>` : "Not available"}</p>
  </section>`;
}

const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

function vcSeasonTemplate(season) {
  const rows = days
    .map(
      (day) => `<tr><th scope="row">${day}</th><td>${season.standardHours?.[day] || "—"}</td></tr>`
    )
    .join("");
  return `<section class="vc-season">
    <h3>${season.name}</h3>
    ${season.description ? `<p>${season.description}</p>` : ""}
    <table class="vc-hours">${rows}</table>
  </section>`;
}

export function vcHoursTemplate(operatingHours) {
  if (!operatingHours?.length) return "<p>No hours listed.</p>";
  return operatingHours.map(vcSeasonTemplate).join("");
}
