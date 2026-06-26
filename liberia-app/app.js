const counties = [
  {
    name: "Montserrado",
    capital: "Bensonville",
    summary: "Home to Monrovia, Liberia's capital city and busiest coastal hub.",
    tags: ["capital area", "coast", "commerce"],
  },
  {
    name: "Nimba",
    capital: "Sanniquellie",
    summary: "A northern county known for highland landscapes, farming communities, and cross-border trade.",
    tags: ["mountains", "farming", "north"],
  },
  {
    name: "Grand Bassa",
    capital: "Buchanan",
    summary: "A coastal county with beaches, port activity, and Bassa cultural heritage.",
    tags: ["beaches", "port", "heritage"],
  },
  {
    name: "Bong",
    capital: "Gbarnga",
    summary: "Central Liberia's gateway for education, markets, and inland travel routes.",
    tags: ["central", "markets", "education"],
  },
  {
    name: "Lofa",
    capital: "Voinjama",
    summary: "A forested northern county with strong agricultural traditions and rich local cultures.",
    tags: ["forest", "agriculture", "north"],
  },
  {
    name: "Sinoe",
    capital: "Greenville",
    summary: "A southeastern coastal county near rainforest areas and river communities.",
    tags: ["rainforest", "coast", "southeast"],
  },
  {
    name: "Maryland",
    capital: "Harper",
    summary: "Liberia's far southeast, noted for historic Harper and dramatic Atlantic shoreline.",
    tags: ["history", "shoreline", "southeast"],
  },
  {
    name: "Grand Gedeh",
    capital: "Zwedru",
    summary: "An inland southeastern county surrounded by forests and road links toward the border.",
    tags: ["forest", "inland", "southeast"],
  },
  {
    name: "River Gee",
    capital: "Fish Town",
    summary: "A younger county with river landscapes, rural towns, and southeast travel routes.",
    tags: ["rivers", "rural", "southeast"],
  },
];

const focusItems = [
  {
    title: "Monrovia",
    note: "Start with Waterside markets, coastal views, and the story of Liberia's capital.",
  },
  {
    title: "Sapo National Park",
    note: "Liberia's largest protected rainforest is a major conservation symbol.",
  },
  {
    title: "Buchanan",
    note: "A useful stop for beaches, port history, and Grand Bassa culture.",
  },
];

const styles = [
  {
    id: "first",
    icon: "1",
    title: "First visit",
    description: "Balanced city, coast, and history.",
    days: [
      ["Day 1", "Arrive in Monrovia, settle in, and visit a local market."],
      ["Day 2", "Explore Monrovia history, food, and Atlantic viewpoints."],
      ["Day 3", "Travel toward Buchanan for beach time and Grand Bassa culture."],
      ["Day 4", "Return with a flexible stop for crafts, music, or community visits."],
    ],
  },
  {
    id: "nature",
    icon: "2",
    title: "Nature focus",
    description: "Rainforest, rivers, and quieter routes.",
    days: [
      ["Day 1", "Prepare in Monrovia and confirm local transport."],
      ["Day 2", "Head inland toward forest communities and farming areas."],
      ["Day 3", "Plan a guided nature visit with conservation-minded operators."],
      ["Day 4", "Return slowly, saving time for roadside markets and local food."],
    ],
  },
  {
    id: "culture",
    icon: "3",
    title: "Culture weekend",
    description: "Food, music, neighborhoods, and history.",
    days: [
      ["Day 1", "Try Liberian dishes and visit central Monrovia neighborhoods."],
      ["Day 2", "Meet local makers, hear live music, and explore coastal hangouts."],
      ["Day 3", "Take a short day trip and collect notes for a longer return visit."],
    ],
  },
];

const cultureCards = [
  {
    title: "Food",
    body: "Rice is central to many meals. Common dishes include jollof rice, palm butter, cassava leaf, and pepper soup.",
    reveal: "Ask what is fresh that day; local kitchens often work around what came in from farms or the coast.",
  },
  {
    title: "Languages",
    body: "English is the official language, and Liberian English is widely spoken. Many communities also use local languages.",
    reveal: "A warm greeting goes a long way: start with hello, ask how the person is, and listen for the rhythm of the reply.",
  },
  {
    title: "Music",
    body: "Liberian music blends local styles with gospel, hip-hop, Afrobeats, and dance sounds from across West Africa.",
    reveal: "Look for local radio, community events, and live spots to hear what is current.",
  },
  {
    title: "History",
    body: "Liberia has a distinctive history as Africa's oldest modern republic, with Monrovia named after James Monroe.",
    reveal: "For deeper learning, pair monuments and museums with conversations led by local guides.",
  },
];

const partnerListings = [
  {
    name: "Monrovia City Stay",
    type: "Hotel",
    location: "Monrovia",
    offer: "Featured room deals for first-time visitors.",
    price: "$45/mo ad",
  },
  {
    name: "Bassa Coast Tours",
    type: "Tour guide",
    location: "Buchanan",
    offer: "Beach day trips, history walks, and local food stops.",
    price: "10% referral",
  },
  {
    name: "Liberia Eats",
    type: "Restaurant",
    location: "Monrovia",
    offer: "Paid placement for jollof rice, palm butter, and lunch specials.",
    price: "$15/mo listing",
  },
  {
    name: "Reliable Ride LR",
    type: "Transport",
    location: "County routes",
    offer: "Airport pickup and county travel leads from visitors.",
    price: "10% referral",
  },
];

const defaultPaymentLink =
  "https://wa.me/231880035290?text=Hello%2C%20I%20want%20to%20make%20a%20payment%20for%20the%20Liberia%20Guide%20App.";
const bookingPhone = "231880035290";

const quizQuestions = [
  {
    question: "What is Liberia's capital?",
    options: ["Monrovia", "Buchanan", "Gbarnga"],
    answer: "Monrovia",
  },
  {
    question: "How many counties does Liberia have?",
    options: ["10", "15", "21"],
    answer: "15",
  },
  {
    question: "Which ocean borders Liberia?",
    options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean"],
    answer: "Atlantic Ocean",
  },
  {
    question: "Which county includes Buchanan?",
    options: ["Grand Bassa", "Lofa", "River Gee"],
    answer: "Grand Bassa",
  },
];

let activeStyle = styles[0];
let quizIndex = 0;
let score = 0;
let answered = false;

const navButtons = document.querySelectorAll(".nav-button");
const views = document.querySelectorAll(".view");
const countyGrid = document.querySelector("#countyGrid");
const searchInput = document.querySelector("#countySearch");
const dailyFocus = document.querySelector("#dailyFocus");
const travelStyles = document.querySelector("#travelStyles");
const itinerary = document.querySelector("#itinerary");
const savedOutline = document.querySelector("#savedOutline");
const savePlan = document.querySelector("#savePlan");
const cultureGrid = document.querySelector("#cultureGrid");
const questionText = document.querySelector("#questionText");
const answerList = document.querySelector("#answerList");
const quizProgress = document.querySelector("#quizProgress");
const scoreText = document.querySelector("#scoreText");
const nextQuestion = document.querySelector("#nextQuestion");
const listingGrid = document.querySelector("#listingGrid");
const buyPremium = document.querySelector("#buyPremium");
const premiumStatus = document.querySelector("#premiumStatus");
const partnerForm = document.querySelector("#partnerForm");
const partnerLeads = document.querySelector("#partnerLeads");
const paymentLinkInput = document.querySelector("#paymentLink");
const savePaymentLink = document.querySelector("#savePaymentLink");
const testPaymentLink = document.querySelector("#testPaymentLink");
const paymentStatus = document.querySelector("#paymentStatus");
const bookingForm = document.querySelector("#bookingForm");
const bookingList = document.querySelector("#bookingList");
const bookingStatus = document.querySelector("#bookingStatus");
const clearBookings = document.querySelector("#clearBookings");
const adminLogin = document.querySelector("#adminLogin");
const adminDashboard = document.querySelector("#adminDashboard");
const adminLoginForm = document.querySelector("#adminLoginForm");
const adminLoginStatus = document.querySelector("#adminLoginStatus");
const adminPasswordForm = document.querySelector("#adminPasswordForm");
const adminLogout = document.querySelector("#adminLogout");
const defaultAdminPassword = "@Victoria20";
let isAdminUnlocked = sessionStorage.getItem("liberiaAdminUnlocked") === "true";

function switchView(viewId) {
  navButtons.forEach((button) => {
    const isActive = button.dataset.view === viewId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  views.forEach((view) => {
    view.classList.toggle("active", view.id === viewId);
  });

  if (viewId === "admin") {
    renderAdminAccess();
  }
}

function renderCounties(items) {
  countyGrid.innerHTML = items
    .map(
      (county) => `
        <article class="county-card">
          <div>
            <h3>${county.name}</h3>
            <p><strong>Capital:</strong> ${county.capital}</p>
          </div>
          <p>${county.summary}</p>
          <div class="tag-row">
            ${county.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function filterCounties() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = counties.filter((county) => {
    const text = `${county.name} ${county.capital} ${county.summary} ${county.tags.join(" ")}`.toLowerCase();
    return text.includes(term);
  });
  renderCounties(filtered);
}

function renderFocus() {
  const item = focusItems[new Date().getDay() % focusItems.length];
  dailyFocus.innerHTML = `<strong>${item.title}</strong><p>${item.note}</p>`;
}

function renderTravelStyles() {
  travelStyles.innerHTML = styles
    .map(
      (style) => `
        <button class="style-choice ${style.id === activeStyle.id ? "active" : ""}" type="button" data-style="${style.id}">
          <span>${style.icon}</span>
          <div>
            <strong>${style.title}</strong>
            <small>${style.description}</small>
          </div>
        </button>
      `
    )
    .join("");
}

function renderItinerary() {
  itinerary.innerHTML = activeStyle.days
    .map(
      ([day, plan]) => `
        <div class="day-row">
          <strong>${day}</strong>
          <p>${plan}</p>
        </div>
      `
    )
    .join("");
}

function renderSavedOutline() {
  const saved = JSON.parse(localStorage.getItem("liberiaGuidePlan") || "[]");
  if (!saved.length) {
    savedOutline.innerHTML = "<li>No saved outline yet. Build one in Planner.</li>";
    return;
  }

  savedOutline.innerHTML = saved.map((item) => `<li>${item}</li>`).join("");
}

function renderCultureCards() {
  cultureGrid.innerHTML = cultureCards
    .map(
      (card, index) => `
        <article class="culture-card">
          <h3>${card.title}</h3>
          <p>${card.body}</p>
          <p class="reveal-text" id="reveal-${index}" hidden>${card.reveal}</p>
          <button type="button" data-reveal="${index}">Show tip</button>
        </article>
      `
    )
    .join("");
}

function renderListings() {
  const listings = [...getApprovedAds(), ...partnerListings];
  listingGrid.innerHTML = listings
    .map(
      (listing) => `
        <article class="listing-card">
          <div>
            <span class="listing-type">${listing.type}</span>
            <h4>${listing.name}</h4>
            <p>${listing.location}</p>
          </div>
          <p>${listing.offer}</p>
          <div class="listing-footer">
            <strong>${listing.price}</strong>
            <button type="button" data-lead="${listing.name}">Request info</button>
          </div>
        </article>
      `
    )
    .join("");
}

function getPartnerLeads() {
  return JSON.parse(localStorage.getItem("liberiaPartnerLeads") || "[]");
}

function savePartnerLeads(leads) {
  localStorage.setItem("liberiaPartnerLeads", JSON.stringify(leads));
}

function renderPartnerLeads() {
  const leads = getPartnerLeads();
  if (!leads.length) {
    partnerLeads.innerHTML = "<li>No partner leads saved yet.</li>";
    return;
  }

  partnerLeads.innerHTML = leads
    .map((lead) => `<li><strong>${lead.business}</strong><span>${lead.type} - ${lead.contact} - ${lead.status || "pending"}</span></li>`)
    .join("");
}

function getApprovedAds() {
  return JSON.parse(localStorage.getItem("liberiaApprovedAds") || "[]");
}

function saveApprovedAds(ads) {
  localStorage.setItem("liberiaApprovedAds", JSON.stringify(ads));
}

function leadToAd(lead) {
  return {
    name: lead.business,
    type: lead.type,
    location: "Liberia",
    offer: `Sponsored listing. Contact: ${lead.contact}`,
    price: lead.package || "$15/mo listing",
  };
}

function renderAdminDashboard() {
  if (!isAdminUnlocked) {
    return;
  }

  const leads = getPartnerLeads();
  const ads = getApprovedAds();
  const pending = leads.filter((lead) => lead.status !== "approved");
  const paid = pending.filter((lead) => lead.status === "paid");
  document.querySelector("#pendingCount").textContent = pending.length;
  document.querySelector("#paidCount").textContent = paid.length;
  document.querySelector("#liveAdCount").textContent = ads.length;

  const adminLeadList = document.querySelector("#adminLeadList");
  const adminLiveList = document.querySelector("#adminLiveList");

  if (!pending.length) {
    adminLeadList.innerHTML = "<li>No pending business requests.</li>";
  } else {
    adminLeadList.innerHTML = pending
      .map(
        (lead, index) => `
          <li>
            <div>
              <strong>${lead.business}</strong>
              <span>${lead.type} - ${lead.contact}</span>
              <span>Status: ${lead.status || "pending payment"}</span>
            </div>
            <div class="admin-actions">
              <button type="button" data-admin-action="paid" data-index="${index}">Mark paid</button>
              <button type="button" data-admin-action="approve" data-index="${index}">Approve ad</button>
              <button type="button" data-admin-action="remove" data-index="${index}">Remove</button>
            </div>
          </li>
        `
      )
      .join("");
  }

  if (!ads.length) {
    adminLiveList.innerHTML = "<li>No approved ads yet.</li>";
  } else {
    adminLiveList.innerHTML = ads
      .map(
        (ad, index) => `
          <li>
            <div>
              <strong>${ad.name}</strong>
              <span>${ad.type} - ${ad.price}</span>
              <span>${ad.offer}</span>
            </div>
            <div class="admin-actions">
              <button type="button" data-live-action="remove" data-index="${index}">Remove ad</button>
            </div>
          </li>
        `
      )
      .join("");
  }
}

function getAdminPassword() {
  return localStorage.getItem("liberiaAdminPassword") || defaultAdminPassword;
}

function renderAdminAccess() {
  adminLogin.hidden = isAdminUnlocked;
  adminDashboard.hidden = !isAdminUnlocked;
  if (isAdminUnlocked) {
    adminLoginStatus.textContent = "";
    renderAdminDashboard();
  } else {
    adminLoginStatus.textContent = "Default password: @Victoria20. Change it after login.";
  }
}

function getPaymentLink() {
  return localStorage.getItem("liberiaPaymentLink") || defaultPaymentLink;
}

function isValidPaymentLink(link) {
  return /^https?:\/\/.+/i.test(link);
}

function updatePaymentStatus(message) {
  paymentStatus.textContent = message;
  premiumStatus.textContent = message;
}

function openPaymentLink(reason) {
  const link = getPaymentLink();
  if (!isValidPaymentLink(link)) {
    updatePaymentStatus("Add a full PayPal, Stripe, mobile-money, or WhatsApp link first.");
    switchView("marketplace");
    paymentLinkInput.focus();
    return;
  }

  updatePaymentStatus(`Opening payment for ${reason}.`);
  window.open(link, "_blank", "noopener");
}

function renderPaymentSetup() {
  const link = getPaymentLink();
  paymentLinkInput.value = link;
  if (link) {
    updatePaymentStatus("Payment contact is ready for 0880035290. Paid buttons will open the payment chat or checkout page.");
  } else {
    updatePaymentStatus("Paste a payment link to start receiving payments.");
  }
}

function getBookings() {
  return JSON.parse(localStorage.getItem("liberiaBookings") || "[]");
}

function saveBookings(bookings) {
  localStorage.setItem("liberiaBookings", JSON.stringify(bookings));
}

function renderBookings() {
  const bookings = getBookings();
  if (!bookings.length) {
    bookingList.innerHTML = "<li>No bookings yet.</li>";
    return;
  }

  bookingList.innerHTML = bookings
    .map(
      (booking) => `
        <li>
          <div>
            <strong>${booking.name}</strong>
            <span>${booking.service} - ${booking.date}</span>
          </div>
          <p>${booking.phone}</p>
          <p>${booking.message || "No extra message."}</p>
        </li>
      `
    )
    .join("");
}

function buildBookingMessage(booking) {
  return [
    "New Liberia Guide booking request",
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Service: ${booking.service}`,
    `Date: ${booking.date}`,
    `Message: ${booking.message || "No extra message."}`,
  ].join("\n");
}

function renderQuiz() {
  const current = quizQuestions[quizIndex];
  answered = false;
  quizProgress.textContent = `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  questionText.textContent = current.question;
  answerList.innerHTML = current.options
    .map((option) => `<button class="answer-button" type="button">${option}</button>`)
    .join("");
  nextQuestion.textContent = quizIndex === quizQuestions.length - 1 ? "Restart" : "Next";
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

searchInput.addEventListener("input", filterCounties);

travelStyles.addEventListener("click", (event) => {
  const button = event.target.closest("[data-style]");
  if (!button) return;
  activeStyle = styles.find((style) => style.id === button.dataset.style);
  renderTravelStyles();
  renderItinerary();
});

savePlan.addEventListener("click", () => {
  const saved = activeStyle.days.map(([day, plan]) => `${day}: ${plan}`);
  localStorage.setItem("liberiaGuidePlan", JSON.stringify(saved));
  renderSavedOutline();
  switchView("overview");
});

cultureGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-reveal]");
  if (!button) return;
  const reveal = document.querySelector(`#reveal-${button.dataset.reveal}`);
  const isHidden = reveal.hasAttribute("hidden");
  reveal.toggleAttribute("hidden", !isHidden);
  button.textContent = isHidden ? "Hide tip" : "Show tip";
});

listingGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lead]");
  if (!button) return;

  const leads = getPartnerLeads();
  leads.unshift({
    business: button.dataset.lead,
    type: "Customer inquiry",
    contact: "Traveler requested info",
    status: "pending",
    package: "10% referral",
  });
  savePartnerLeads(leads.slice(0, 6));
  renderPartnerLeads();
  renderAdminDashboard();
  openPaymentLink(`${button.dataset.lead} advertising or referral`);
});

buyPremium.addEventListener("click", () => {
  openPaymentLink("Liberia Traveler Pro");
});

savePaymentLink.addEventListener("click", () => {
  const link = paymentLinkInput.value.trim();
  if (!isValidPaymentLink(link)) {
    updatePaymentStatus("Use a full link that starts with http:// or https://.");
    return;
  }

  localStorage.setItem("liberiaPaymentLink", link);
  renderPaymentSetup();
});

testPaymentLink.addEventListener("click", () => {
  openPaymentLink("test checkout");
});

partnerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(partnerForm);
  const leads = getPartnerLeads();
  leads.unshift({
    business: formData.get("business"),
    type: formData.get("type"),
    contact: formData.get("contact"),
    status: "pending",
    package: "$15/mo listing",
  });
  savePartnerLeads(leads.slice(0, 6));
  partnerForm.reset();
  renderPartnerLeads();
  renderAdminDashboard();
});

adminLoginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(adminLoginForm);
  if (formData.get("password") !== getAdminPassword()) {
    adminLoginStatus.textContent = "Wrong password.";
    return;
  }

  isAdminUnlocked = true;
  sessionStorage.setItem("liberiaAdminUnlocked", "true");
  adminLoginForm.reset();
  document.querySelector("#adminStatus").textContent = "Admin dashboard unlocked.";
  renderAdminAccess();
});

adminPasswordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(adminPasswordForm);
  localStorage.setItem("liberiaAdminPassword", formData.get("newPassword"));
  adminPasswordForm.reset();
  document.querySelector("#adminStatus").textContent = "Admin password changed.";
});

adminLogout.addEventListener("click", () => {
  isAdminUnlocked = false;
  sessionStorage.removeItem("liberiaAdminUnlocked");
  document.querySelector("#adminStatus").textContent = "Admin dashboard locked.";
  renderAdminAccess();
});

document.querySelector("#adminLeadList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-admin-action]");
  if (!button) return;

  const leads = getPartnerLeads();
  const index = Number(button.dataset.index);
  const lead = leads[index];
  if (!lead) return;

  if (button.dataset.adminAction === "paid") {
    lead.status = "paid";
    document.querySelector("#adminStatus").textContent = `${lead.business} marked as paid.`;
  }

  if (button.dataset.adminAction === "approve") {
    const ads = getApprovedAds();
    ads.unshift(leadToAd({ ...lead, status: "approved" }));
    saveApprovedAds(ads);
    leads.splice(index, 1);
    document.querySelector("#adminStatus").textContent = `${lead.business} is now live on the website.`;
  }

  if (button.dataset.adminAction === "remove") {
    leads.splice(index, 1);
    document.querySelector("#adminStatus").textContent = `${lead.business} request removed.`;
  }

  savePartnerLeads(leads);
  renderPartnerLeads();
  renderAdminDashboard();
  renderListings();
});

document.querySelector("#adminLiveList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-live-action]");
  if (!button) return;

  const ads = getApprovedAds();
  const index = Number(button.dataset.index);
  const ad = ads[index];
  if (!ad) return;
  ads.splice(index, 1);
  saveApprovedAds(ads);
  document.querySelector("#adminStatus").textContent = `${ad.name} removed from live ads.`;
  renderAdminDashboard();
  renderListings();
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const booking = {
    name: formData.get("name").trim(),
    phone: formData.get("phone").trim(),
    service: formData.get("service"),
    date: formData.get("date"),
    message: formData.get("message").trim(),
  };
  const bookings = getBookings();
  bookings.unshift(booking);
  saveBookings(bookings.slice(0, 20));
  renderBookings();
  bookingForm.reset();
  bookingStatus.textContent = "Booking saved. Opening WhatsApp so the request can be sent to you.";
  const message = encodeURIComponent(buildBookingMessage(booking));
  window.open(`https://wa.me/${bookingPhone}?text=${message}`, "_blank", "noopener");
});

clearBookings.addEventListener("click", () => {
  localStorage.removeItem("liberiaBookings");
  renderBookings();
  bookingStatus.textContent = "Saved bookings cleared on this browser.";
});

answerList.addEventListener("click", (event) => {
  const button = event.target.closest(".answer-button");
  if (!button || answered) return;

  answered = true;
  const current = quizQuestions[quizIndex];
  const isCorrect = button.textContent === current.answer;
  if (isCorrect) score += 1;

  Array.from(answerList.children).forEach((answer) => {
    answer.classList.toggle("correct", answer.textContent === current.answer);
    answer.classList.toggle("wrong", answer === button && !isCorrect);
  });
  scoreText.textContent = `Score: ${score}`;
});

nextQuestion.addEventListener("click", () => {
  if (quizIndex === quizQuestions.length - 1) {
    quizIndex = 0;
    score = 0;
    scoreText.textContent = "Score: 0";
  } else {
    quizIndex += 1;
  }
  renderQuiz();
});

renderFocus();
renderCounties(counties);
renderTravelStyles();
renderItinerary();
renderSavedOutline();
renderCultureCards();
renderListings();
renderPartnerLeads();
renderPaymentSetup();
renderBookings();
renderAdminAccess();
renderQuiz();
