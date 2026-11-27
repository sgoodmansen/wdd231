import spritePath from "../images/sprite.symbol.svg";

export function parkInfoTemplate(info) {
  return `<a href="/" class="hero-banner__title">${info.name}</a>
  <p class="hero-banner__subtitle">
    <span>${info.designation}</span>
    <span>${info.states}</span>
  </p>`;
}

export function mediaCardTemplate(info){
  return `
    <article class="media-card">
      <a href="${info.link}">
        <img src="${info.image}" alt="" />
      </a>
      <h2>
        <a href="${info.link}">${info.name}</a>
      </h2>
      <p>${info.description}</p>
    </article>
  `;
}

export function alertTemplate(alert) {
  let alertType;

  if (alert.category === "Park Closure") {
    alertType = "closure";
  } else {
    alertType = alert.category.toLowerCase();
  }

  return `
    <li class="alert">
      <svg class="icon" focusable="false" aria-hidden="true">
        <use href="${spritePath}#alert-${alertType}"></use>
      </svg>
      <div>
        <h3 class="alert-${alertType}">${alert.title}</h3>
        <p>${alert.description}</p>
      </div>
    </li>
  `;
}

export function visitorCenterTemplate(visitorCenter) {
  return `
    <article class="visitor-center">
      
      <h3>
        <a href="visitor-center.html?id=${visitorCenter.id}">
          ${visitorCenter.name}
        </a>
      </h3>
      <p>${visitorCenter.description}</p>
      <p>${visitorCenter.directionsInfo}</p>
    </article>
  `;
}

export function vcImageTemplate(image) {
  return `
  <li>
    <img src="${image.url}" alt="${image.altText}" loading="lazy">
  </li>
  `;
}

export function listTemplate(data, contentTemplate) {
  return `<ul>${data.map(contentTemplate).join("")}</ul>`;
}

export function activityTemplate(activity) {
  return `
    <li>${activity.name}</li>
  `;
}

export function vcAmenityTemplate(amenity) {
  return `<li>${amenity}</li>`;
}

export function vcAddressTemplate(address) {
  const street = [
    address.line1,
    address.line2,
    address.line3
  ].filter(Boolean).join("<br>");

  return `
    <div class="vc-address">
      <h3>${address.type} Address </h3>
      <p>
        ${street}${street ? "<br>" : ""}
        ${address.city}, ${address.stateCode} ${address.postalCode}
      </p>
    </div>
  `;
}

export function vcContactTemplate(contacts) {
  const phone = contacts?.phoneNumbers?.[0]?.phoneNumber;
  const email = contacts?.emailAddresses?.[0]?.emailAddress;

  return `
    <div class="vc-contact">
      <h3>Phone</h3>
      <p>${phone || "Phone number is not available."}</p>
      <h3>Email</h3>
      <p>${
        email ? `<a href="mailto:${email}">${email}</a>`
        : "Email address is not available."
      }</p>
  `;
}

export function vcDetailsTemplate(id, iconId, label, content) {
  return `
    <details name="vc-details" id="${id}">
      <summary>
        <svg class="icon" role="presentation" focusable="false">
          <use href="/images/sprite.symbol.svg#${iconId}"></use>
        </svg>
        ${label}
      </summary>
      ${content}
    </details>
  `;
}

function getMailingAddress(addresses) {
  const mailing = addresses.find((address) => address.type === "Mailing");  

  return mailing;
}

function getVoicePhone(phoneNumbers) {
  const voicePhone = phoneNumbers.find((phoneNumber) => phoneNumber.type === "Voice");

  return voicePhone;
}

export function footerTemplate(info) {
  const mailing = getMailingAddress(info.addresses);
  const voicePhone = getVoicePhone(info.contacts.phoneNumbers);

  return `
    <section class="contact">
      <h2>Contact Info</h2>

      <h3>Mailing Address: </h3>
      <p>
        ${mailing.line1}<br>
        ${mailing.city}, ${mailing.stateCode} ${mailing.postalCode}
      </p>

      <h3>Phone:</h3>
      <p>${voicePhone.phoneNumber}</p>
    </section>
  `;
}