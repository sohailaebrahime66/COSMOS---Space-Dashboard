// WRITE YOUR JS CODE HERE
let navLinks = document.querySelectorAll(".nav-link");

let sections = {
  "today-in-space": document.getElementById("today-in-space"),
  launches: document.getElementById("launches-section"),
  planets: document.getElementById("planets"),
};
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function (e) {
    let sectionName = this.dataset.section;
    for (let i in sections) {
      sections[i].classList.add("hidden");
    }
    sections[sectionName].classList.remove("hidden");
    for (let k = 0; k < navLinks.length; k++) {
      navLinks[k].classList.remove("bg-blue-500/10", "text-blue-400");
    }
    this.classList.add("bg-blue-500/10", "text-blue-400");
    if (sectionName === "today-in-space") {
      displayTodayApi();
    }
    if (sectionName === "launches") {
      displayupcomingLaunches();
    }
  });
}

let todaySpaceApi = [];
async function todaySapace() {
  let res = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=RyirygDKfdovm8knMlh02yIMCGG41R1nnhMW0Tjb`
  );
  let data = await res.json();
  todaySpaceApi.push(data);
  console.log("todaySpaceApi", todaySpaceApi);
  displayTodayApi();
}
todaySapace();

function displayTodayApi() {
  cartonaa = "";
  for (let i = 0; i < todaySpaceApi.length; i++) {
    cartonaa += `<div class="max-w-7xl mx-auto">
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6"
          >
            <div>
              <h2 class="text-xl md:text-2xl font-space font-bold mb-1">
                Today in Space
              </h2>
              <p id="apod-date" class="text-slate-400 text-xs md:text-sm">
                Astronomy Picture of the+ Day - ${todaySpaceApi[i].date}
              </p>
            </div>
            <div class="flex items-center space-x-2 md:space-x-3">
              <label for="apod-date-input" class="date-input-wrapper">
                <input
                  type="date"
                  id="apod-date-input"
                  class="custom-date-input"
                  value="${todaySpaceApi[i].date}"
                  max=""
                  min="1995-06-16"
                />
                <span class="text-sm">${todaySpaceApi[i].date}</span>
              </label>
              <button
                id="load-date-btn"
                class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2"
              >
                <i class="fas fa-search"></i>
                <span class="hidden sm:inline">Load</span>
              </button>
              <button
                id="today-apod-btn"
                class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm"
              >
                Today
              </button>
            </div>
          </div>
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            <div class="xl:col-span-2">
              <div
                id="apod-image-container"
                class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center"
              >
                <div id="apod-loading" class="text-center hidden">
                  <i
                    class="fas fa-spinner fa-spin text-4xl text-blue-400 mb-4"
                  ></i>
                  <p class="text-slate-400">Loading today's image...</p>
                </div>
                <!-- Using a placeholder image or one from assets if available. Using a reliable external placeholder for now or a relative path if we knew one. Sticking to a colored placeholder div if no image, but let's try a realistic placeholder or just the rocket icon style used elsewhere if we want to be safe. But user wants design. I'll use a relative path assuming assets exist or a generic space placeholder. -->
                <img
                  id="apod-image"
                  class="w-full h-full object-cover"
                  src="${todaySpaceApi[i].hdurl}"
                  alt="Astronomy Picture of the Day"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div class="absolute bottom-6 left-6 right-6">
                    <button
                     onclick="window.open('${todaySpaceApi[i].hdurl}', '_blank')"
                      class="w-full py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors"
                    >
                      <i class="fas fa-expand mr-2"></i>View Full Resolution
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="space-y-4 md:space-y-6">
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6"
              >
                <h3
                  id="apod-title"
                  class="text-lg md:text-2xl font-semibold mb-3 md:mb-4"
                >
                  ${todaySpaceApi[i].title}
                </h3>
                <div
                  class="flex items-center space-x-4 mb-4 text-sm text-slate-400"
                >
                  <span id="apod-date-detail"
                    ><i class="far fa-calendar mr-2"></i>${todaySpaceApi[i].date}</span
                  >
                </div>
                <p
                  id="apod-explanation"
                  class="text-slate-300 leading-relaxed mb-4"
                >
              ${todaySpaceApi[i].explanation}
                </p>
                <div
                  id="apod-copyright"
                  class="text-xs text-slate-400 italic mb-4"
                >
                  &copy; NASA/JPL
                </div>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-3 flex items-center">
                  <i class="fas fa-info-circle text-blue-400 mr-2"></i>
                  Image Details
                </h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between">
                    <span class="text-slate-400">Date</span>
                    <span id="apod-date-info" class="font-medium"
                      >${todaySpaceApi[i].date}</span
                    >
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Media Type</span>
                    <span id="apod-media-type" class="font-medium">${todaySpaceApi[i].media_type}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-400">Source</span>
                    <span class="font-medium">NASA APOD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
  }
  document.querySelector("#today-in-space").innerHTML = cartonaa;
}

// ALL planets
let allplanets;

async function planets() {
  try {
    let res = await fetch(
      `https://solar-system-opendata-proxy.vercel.app/api/planets`,
      { cache: "force-cache" }
    );
    let data = await res.json();
    allplanets = data.bodies;
    console.log(allplanets);
    displayplanets();
    displayPlanetComparison();
  } catch (err) {
    console.error("Failed to fetch planets:", err);
  }
}
planets();

function displayplanets() {
  if (!allplanets) return;

  let cartonaa = "";

  for (let i = 0; i < allplanets.length; i++) {
    cartonaa += `
     <div class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group" onclick="displaychoosenplant(${i})">
       <div class="relative mb-3 h-24 flex items-center justify-center">
         <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform" src="${
           allplanets[i].image
         }" alt="${allplanets[i].englishName}" />
       </div>
       <h4 class="font-semibold text-center text-sm">${
         allplanets[i].englishName
       }</h4>
       <p class="text-xs text-slate-400 text-center">${
         allplanets[i].inclination || "N/A"
       } AU</p>
      </div>
     `;
  }

  document.getElementById("planets-grid").innerHTML = cartonaa;
}

function displaychoosenplant(index) {
  let planet = allplanets[index];

  let distance = planet.semimajorAxis;
  let totalDistance = (distance / 1000000).toFixed(1) + "M km";

  let totalperihelion = (planet.perihelion / 1000000).toFixed(1) + "M km";
  let totalAphelion = (planet.aphelion / 1000000).toFixed(1) + "M km";
  let totalescape = (planet.escape / 1000).toFixed(2);

  document.getElementById("planet-detail-image").src = planet.image;
  document.querySelector("#planet-detail-description").innerHTML =
    planet.description;
  document.getElementById("planet-detail-name").textContent =
    planet.englishName;
  document.getElementById("planet-distance").textContent = totalDistance;
  document.getElementById("planet-radius").textContent =
    planet.meanRadius + " Km";
  document.getElementById("planet-mass").textContent =
    planet.mass.massValue + " x 10^" + planet.mass.massExponent + " kg";
  document.getElementById("planet-density").textContent =
    planet.density + "  g/cm³";
  document.getElementById("planet-orbital-period").textContent =
    planet.sideralOrbit + " days";
  document.getElementById("planet-rotation").textContent =
    planet.sideralRotation + " hours";
  document.getElementById("planet-moons").textContent = planet.moons
    ? planet.moons.length
    : 0;
  document.getElementById("planet-gravity").textContent =
    planet.gravity + " m/s²";
  document.getElementById("planet-discoverer").textContent = planet.discoveredBy
    ? planet.discoveredBy
    : "Known since antiquity";
  document.getElementById("planet-discovery-date").textContent =
    planet.discoveryDate ? planet.discoveryDate : "Ancient";
  document.getElementById("planet-body-type").textContent = planet.bodyType;
  document.getElementById("planet-volume").textContent =
    planet.vol.volValue + " x10^" + planet.vol.volExponent + " km³";
  document.getElementById("planet-perihelion").textContent = totalperihelion;
  document.getElementById("planet-aphelion").textContent = totalAphelion;
  document.getElementById("planet-eccentricity").textContent =
    planet.eccentricity;
  document.getElementById("planet-inclination").textContent =
    planet.inclination;
  document.getElementById("planet-axial-tilt").textContent = planet.axialTilt;
  document.getElementById("planet-temp").textContent = planet.avgTemp + " °C";
  document.getElementById("planet-escape").textContent = totalescape + " km/s";
  document.getElementById("planet-facts").innerHTML = `
                    <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Mass: ${
                        planet.mass.massValue +
                        " x 10^" +
                        planet.mass.massExponent +
                        " kg"
                      }</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Surface gravity:${planet.gravity + " m/s²"}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Density:${planet.density + "  g/cm³"}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Axial tilt:${planet.axialTilt + "°"}</span
                    >
                  </li>
  `;
}

// Planet Comparison

function getPlanetTypeStyle(type) {
  if (type === "Ice Giant") {
    return "background-color: #3b82f680; color: #60a5fa";
  } else if (type === "Gas Giant") {
    return "background-color: #a855f780; color: #c084fc";
  } else {
    return "background-color: #f9731680; color: #fb923c";
  }
}

function displayPlanetComparison() {
  let cartona = "";
  for (let i = 0; i < allplanets.length; i++) {
    let planet = allplanets[i];

    let distanceAU =
      planet.semimajorAxis / 100000
        ? (planet.semimajorAxis / 100000).toFixed(2)
        : "N/A";

    let diameter = planet.meanRadius
      ? (planet.meanRadius * 2).toLocaleString()
      : "N/A";

    let mass = planet.mass ? planet.mass.massValue.toFixed(3) : "N/A";

    let moons = planet.moons ? planet.moons.length : 0;

    cartona += `
    <tr class="hover:bg-slate-800/30 transition-colors">
      <td class="px-4 py-3 sticky left-0 bg-slate-800 z-10">
        <div class="flex items-center space-x-3">
          <img src="${planet.image}" class="w-8 h-8 object-contain" />
          <span class="font-semibold whitespace-nowrap">
            ${planet.englishName}
          </span>
        </div>
      </td>

      <td class="px-4 py-3 text-slate-300">${distanceAU}</td>
      <td class="px-4 py-3 text-slate-300">${diameter}</td>
      <td class="px-4 py-3 text-slate-300">${mass}</td>
      <td class="px-4 py-3 text-slate-300">
        ${planet.sideralOrbit || "N/A"}
      </td>
      <td class="px-4 py-3 text-slate-300">${moons}</td>
      <td class="px-4 py-3">
        <span
          class="px-2 py-1 rounded text-xs"
          style="${getPlanetTypeStyle(planet.type)}"
        >
          ${planet.type}
        </span>
      </td>
    </tr>
  `;
  }

  document.getElementById("planet-comparison-tbody").innerHTML = cartona;
}

// SpaceDevs Launches API

let lanchapi;
async function lanchSpace() {
  try {
    let res = await fetch(
      `https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`
    );
    let data = await res.json();
    lanchapi = data.results;
    copyLaunchApi = structuredClone(lanchapi);
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

lanchSpace();

function displayupcomingLaunches() {
  cartona = "";

  cartona = `<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${lanchapi[0].status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${lanchapi[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${lanchapi[0].launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${lanchapi[0].rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold"> ${new Date(
                          lanchapi[0].net
                        ).toLocaleDateString("en-US", {
                          month: "short",
                          day: "2-digit",
                          year: "numeric",
                        })}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${new Date(
                          lanchapi[0].net
                        ).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: false,
                        })} UTC</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${
                          lanchapi[0].pad.location.name
                        }</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${
                          lanchapi[0].pad.country.name
                        }</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${lanchapi[0].mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    ${
                      lanchapi[0].image
                        ? `
                          <img
                            src="${lanchapi[0].image.image_url}"
                            alt="${lanchapi[0].name}"
                            class="w-full h-full object-cover"
                          />
                        `
                        : `
                          <div
                            class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                          >
                            <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
                          </div>
                        `
                    }
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`;

  document.getElementById("featured-launch").innerHTML = cartona;
  box = "";
  for (let i = 1; i < lanchapi.length; i++) {
    box += `            <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
               ${
                 lanchapi[i].image
                   ? `
        <img
          src="${lanchapi[i].image.image_url}"
          alt="${lanchapi[i].name}"
          class="w-full h-full object-cover"
        />
      `
                   : `
        <i class="fas fa-space-shuttle text-5xl text-slate-700"></i>
      `
               }
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${lanchapi[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${lanchapi[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${lanchapi[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(
                      lanchapi[i].net
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    })}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">      ${new Date(
                      lanchapi[i].net
                    ).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${
                      lanchapi[i].rocket.configuration.name
                    }</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${
                      lanchapi[i].pad.location.name
                    }</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;
  }
  document.getElementById("launches-grid").innerHTML = box;
}
