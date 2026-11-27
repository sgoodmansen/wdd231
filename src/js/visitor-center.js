import "../css/style.css";
import "../css/visitor-center.css";
import { getParkData, getParkVisitorCenterDetails } from "./parkService.mjs";
import { listTemplate, vcImageTemplate, vcAmenityTemplate, vcAddressTemplate, vcContactTemplate, vcDetailsTemplate } from "./templates.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";


function getParam(param) {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
}

const visitorCenterId = getParam("id");
console.log(visitorCenterId);

async function init() {
    const parkData = await getParkData();
    setHeaderFooter(parkData);

    if (!visitorCenterId) {
        console.error("No visitor center ID was provided in the URL");
        return;
    }

    const visitorCenter = await getParkVisitorCenterDetails(visitorCenterId);
    renderVisitorCenter(visitorCenter);
}

function renderVisitorCenter(visitorCenter) {
    document.querySelector("#visitor-center-name").textContent = visitorCenter.name;
    document.querySelector("#visitor-center-description").textContent = visitorCenter.description;

    const image = visitorCenter.images?.[0];
    const imageElement = document.querySelector("#visitor-center-image");
    const addresses = visitorCenter.addresses ?? [];

    if (image) {
        imageElement.src = image.url;
        imageElement.alt = image.altText || visitorCenter.name;
    } else {
        imageElement.hidden = true;
    }

    document.querySelector(".vc-gallery ul").outerHTML =  listTemplate(visitorCenter.images ?? [], vcImageTemplate);
    
    const addressContent = addresses.length
        ? addresses.map(vcAddressTemplate).join("")
        : "<p>Address Information is not available.</p>"

    const directionsContent = 
        "<p id='vc-directions-text'></p>";

    const amenitiesContent = visitorCenter.amenities?.length
        ? listTemplate(visitorCenter.amenities, vcAmenityTemplate)
        : "<p>Amenities information is not available.</p>";

    const contactContent = vcContactTemplate(visitorCenter.contacts);

    document.querySelector("#visitor-center-details").innerHTML = [
        vcDetailsTemplate("vcAddresses", "heading-icon_map-pin", "Addresses", addressContent),
        vcDetailsTemplate("vcDirections", "directions", "Directions", directionsContent),
        vcDetailsTemplate("vcAmenities", "heading-icon_info", "Amenities", amenitiesContent),
        vcDetailsTemplate("vcContact", "phone", "Contact Information", contactContent)
    ].join("");

    document.querySelector("#vc-directions-text").textContent = visitorCenter.directionsInfo || "Directions are not available.";
}

init();