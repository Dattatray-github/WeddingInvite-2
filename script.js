/* ============================================================
   WEDDING CONFIGURATION — EDIT THIS SECTION FOR EACH COUPLE
   Dates use local time in ISO format: YYYY-MM-DDTHH:mm:ss
   Image paths are relative to index.html. Replace the supplied
   SVG artwork/placeholders with your own JPG/PNG files if desired.
   Keep image files inside assets/images/.
   ============================================================ */
const WEDDING = {
  groom: {
    name: "Aarav",
    fullName: "Aarav Deshmukh",
    parents: "Mr. & Mrs. Deshmukh",
    grandparents: "With blessings of the Deshmukh family",
    photo: "assets/images/groom-placeholder.svg"
  },
  bride: {
    name: "Sayali",
    fullName: "Sayali Kulkarni",
    parents: "Mr. & Mrs. Kulkarni",
    grandparents: "With blessings of the Kulkarni family",
    photo: "assets/images/bride-placeholder.svg"
  },
  date: "2027-02-14T11:30:00",
  displayDate: "Sunday, 14 February 2027",
  displayTime: "11:30 AM onwards",
  venue: {
    name: "The Royal Celebration Lawn",
    address: "Baner Road, Pune, Maharashtra 411045, India",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Baner%20Road%2C%20Pune%2C%20Maharashtra",
    embedUrl: "https://www.google.com/maps?q=Baner%20Road%2C%20Pune%2C%20Maharashtra&output=embed"
  },
  whatsappNumber: "919876543210", // Country code + number, digits only
  musicPath: "", // Example: "assets/music/wedding-music.mp3"; leave empty until supplied
  invitationMessage: "श्री विठ्ठल रखुमाईच्या कृपेने आणि आई-वडिलांच्या आशीर्वादाने, आमच्या आयुष्यातील नव्या पर्वाची सुरुवात आपल्या साक्षीने आणि शुभाशीर्वादाने व्हावी, हीच मनापासून इच्छा.",
  familyMessage: "आपण सहकुटुंब, सहपरिवार उपस्थित राहून वधू-वरांना शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
  closingMessage: "आपली उपस्थिती आणि आशीर्वाद हीच आमच्यासाठी अनमोल भेट आहे.",
  events: [
    { title: "Sakharpuda", marathi: "साखरपुडा", icon: "❀", date: "2027-02-12T17:00:00", displayDate: "Friday, 12 February 2027", time: "5:00 PM onwards", venue: "Deshmukh Residence, Pune", durationMinutes: 120 },
    { title: "Haldi Ceremony", marathi: "हळदी समारंभ", icon: "☼", date: "2027-02-13T10:00:00", displayDate: "Saturday, 13 February 2027", time: "10:00 AM onwards", venue: "The Royal Celebration Lawn, Pune", durationMinutes: 120 },
    { title: "Mehendi", marathi: "मेहंदी समारंभ", icon: "❧", date: "2027-02-13T16:00:00", displayDate: "Saturday, 13 February 2027", time: "4:00 PM onwards", venue: "The Royal Celebration Lawn, Pune", durationMinutes: 180 },
    { title: "Wedding Ceremony", marathi: "शुभविवाह", icon: "♕", date: "2027-02-14T11:30:00", displayDate: "Sunday, 14 February 2027", time: "11:30 AM onwards", venue: "The Royal Celebration Lawn, Pune", durationMinutes: 180 },
    { title: "Reception", marathi: "स्नेहभोजन व स्वागत समारंभ", icon: "✦", date: "2027-02-14T19:00:00", displayDate: "Sunday, 14 February 2027", time: "7:00 PM onwards", venue: "The Royal Celebration Lawn, Pune", durationMinutes: 180 }
  ],
  gallery: [
    { src: "assets/images/gallery-1.svg", alt: "A traditional wedding-inspired floral detail", caption: "A little glimpse of our celebration" },
    { src: "assets/images/gallery-2.svg", alt: "A Paithani-inspired wedding detail", caption: "Tradition in every detail" },
    { src: "assets/images/gallery-3.svg", alt: "A warm romantic wedding-inspired scene", caption: "Together is a beautiful place to be" },
    { src: "assets/images/gallery-4.svg", alt: "A festive wedding-inspired floral scene", caption: "Moments to remember" }
  ]
};

/* No framework or build step required. */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const setText = (selector, value) => { const el = $(selector); if (el) el.textContent = value; };
  const fullNames = `${WEDDING.groom.name} & ${WEDDING.bride.name}`;

  // Populate the invitation from the configuration above.
  document.title = `${fullNames} | Wedding Invitation`;
  setText("#brandNames", fullNames);
  setText("#groomNameHero", WEDDING.groom.name);
  setText("#brideNameHero", WEDDING.bride.name);
  setText("#groomNameCard", WEDDING.groom.fullName);
  setText("#brideNameCard", WEDDING.bride.fullName);
  setText("#groomFamilyCard", `Son of ${WEDDING.groom.parents}`);
  setText("#brideFamilyCard", `Daughter of ${WEDDING.bride.parents}`);
  setText("#groomParents", WEDDING.groom.parents);
  setText("#brideParents", WEDDING.bride.parents);
  setText("#groomGrandparents", WEDDING.groom.grandparents || "");
  setText("#brideGrandparents", WEDDING.bride.grandparents || "");
  setText("#weddingDateHero", WEDDING.displayDate);
  setText("#weddingTimeHero", WEDDING.displayTime);
  setText("#closingNames", fullNames);
  setText("#closingDate", WEDDING.displayDate);
  setText("#closingFamilyNames", fullNames);
  setText("#invitationMessage", WEDDING.invitationMessage);
  setText("#familyMessage", WEDDING.familyMessage);
  $("#groomPhoto").src = WEDDING.groom.photo;
  $("#bridePhoto").src = WEDDING.bride.photo;
  setText("#venueName", WEDDING.venue.name);
  setText("#venueAddress", WEDDING.venue.address);
  $("#directionsLink").href = WEDDING.venue.mapsUrl;
  $("#venueMap").src = WEDDING.venue.embedUrl;

  // Opening screen: the main invitation is revealed only after a tap.
  $("#openInvitation").addEventListener("click", () => {
    $("#welcomeScreen").classList.add("is-hidden");
    document.body.classList.remove("locked");
    $("#siteHeader").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.body.classList.add("locked");

  // Responsive navigation.
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Background music: never autoplay; user must press the music control.
  const audio = $("#weddingAudio");
  const musicButton = $("#musicToggle");
  if (WEDDING.musicPath) audio.src = WEDDING.musicPath;
  else { musicButton.disabled = true; musicButton.title = "Add your music file path in script.js"; musicButton.style.opacity = ".55"; }
  musicButton.addEventListener("click", async () => {
    if (!audio.src) return;
    try {
      if (audio.paused) { await audio.play(); musicButton.setAttribute("aria-pressed", "true"); musicButton.setAttribute("aria-label", "Pause wedding music"); musicButton.querySelector(".music-label").textContent = "Pause"; }
      else { audio.pause(); musicButton.setAttribute("aria-pressed", "false"); musicButton.setAttribute("aria-label", "Play wedding music"); musicButton.querySelector(".music-label").textContent = "Music"; }
    } catch (error) { console.error("Unable to play audio:", error); }
  });
  audio.addEventListener("ended", () => { musicButton.setAttribute("aria-pressed", "false"); musicButton.querySelector(".music-label").textContent = "Music"; });

  // Countdown to the wedding date.
  const targetDate = new Date(WEDDING.date).getTime();
  function updateCountdown() {
    const distance = targetDate - Date.now();
    if (distance <= 0) {
      ["#days", "#hours", "#minutes", "#seconds"].forEach(sel => setText(sel, "00"));
      setText("#countdownNote", "Today is the beautiful day! मंगलमय शुभविवाह!");
      return;
    }
    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);
    setText("#days", String(days).padStart(3, "0"));
    setText("#hours", String(hours).padStart(2, "0"));
    setText("#minutes", String(minutes).padStart(2, "0"));
    setText("#seconds", String(seconds).padStart(2, "0"));
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Add-to-calendar links are generated from the event configuration.
  const toCalendarDate = (date) => {
    // Format local date/time components so Google Calendar keeps the venue's local clock time.
    const pad = (n) => String(n).padStart(2, "0");
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
  };
  const eventsGrid = $("#eventsGrid");
  WEDDING.events.forEach((event) => {
    const card = document.createElement("article");
    card.className = "event-card";
    const title = document.createElement("h3"); title.textContent = event.title;
    const marathi = document.createElement("p"); marathi.className = "event-marathi"; marathi.textContent = event.marathi;
    const icon = document.createElement("div"); icon.className = "event-icon"; icon.textContent = event.icon || "✦";
    const date = document.createElement("p"); date.className = "event-date"; date.textContent = event.displayDate;
    const time = document.createElement("p"); time.className = "event-time"; time.textContent = event.time;
    const venue = document.createElement("p"); venue.className = "event-venue"; venue.textContent = event.venue;
    const calendar = document.createElement("button"); calendar.type = "button"; calendar.className = "calendar-btn"; calendar.textContent = "＋ Add to Google Calendar";
    calendar.addEventListener("click", () => {
      const start = new Date(event.date);
      const end = new Date(start.getTime() + (event.durationMinutes || 120) * 60000);
      const params = new URLSearchParams({
        action: "TEMPLATE", text: `${event.title} – ${fullNames}`,
        dates: `${toCalendarDate(start)}/${toCalendarDate(end)}`,
        details: `${event.marathi}\nWe look forward to celebrating with you!`,
        location: event.venue
      });
      window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, "_blank", "noopener");
    });
    card.append(icon, title, marathi, date, time, venue, calendar);
    eventsGrid.appendChild(card);
  });

  // Gallery and accessible lightbox with keyboard and touch-friendly controls.
  const galleryGrid = $("#galleryGrid");
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxCaption = $("#lightboxCaption");
  let activePhoto = 0;
  WEDDING.gallery.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "gallery-item";
    button.setAttribute("aria-label", `Open photo ${index + 1}: ${photo.caption}`);
    const img = document.createElement("img");
    img.src = photo.src; img.alt = photo.alt; img.loading = "lazy";
    button.appendChild(img);
    button.addEventListener("click", () => openLightbox(index));
    galleryGrid.appendChild(button);
  });
  function openLightbox(index) {
    activePhoto = index;
    const photo = WEDDING.gallery[activePhoto];
    lightboxImage.src = photo.src; lightboxImage.alt = photo.alt;
    lightboxCaption.textContent = photo.caption;
    lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; $("#lightboxClose").focus();
  }
  function closeLightbox() {
    lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function changePhoto(step) {
    activePhoto = (activePhoto + step + WEDDING.gallery.length) % WEDDING.gallery.length;
    openLightbox(activePhoto);
  }
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => changePhoto(-1));
  $("#lightboxNext").addEventListener("click", () => changePhoto(1));
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") changePhoto(-1);
    if (event.key === "ArrowRight") changePhoto(1);
  });
  let touchStartX = 0;
  lightbox.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener("touchend", e => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 50) changePhoto(delta > 0 ? -1 : 1);
  }, { passive: true });

  // Venue address copy with clipboard fallback.
  $("#copyAddress").addEventListener("click", async () => {
    const address = WEDDING.venue.address;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(address);
      else {
        const temp = document.createElement("textarea"); temp.value = address; temp.style.position = "fixed"; temp.style.opacity = "0";
        document.body.appendChild(temp); temp.select(); document.execCommand("copy"); temp.remove();
      }
      setText("#copyFeedback", "Venue address copied!");
    } catch (error) { setText("#copyFeedback", "Please copy: " + address); }
  });

  // Share API with WhatsApp and clipboard fallback.
  const inviteText = `You are warmly invited to the wedding of ${fullNames} on ${WEDDING.displayDate} at ${WEDDING.displayTime}. Venue: ${WEDDING.venue.address}. We look forward to celebrating with you!`;
  $("#shareButton").addEventListener("click", async () => {
    const shareData = { title: `${fullNames} | Wedding Invitation`, text: inviteText, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) { await navigator.clipboard.writeText(`${inviteText}\n${window.location.href}`); alert("Invitation link and message copied!"); }
      else window.prompt("Copy your invitation link:", window.location.href);
    } catch (error) { if (error.name !== "AbortError") console.error("Share failed:", error); }
  });
  const whatsappText = encodeURIComponent(`${inviteText}\n${window.location.href}`);
  $("#whatsappLink").href = `https://wa.me/${WEDDING.whatsappNumber}?text=${whatsappText}`;

  // Print-optimized invitation. In the browser print dialog choose Save as PDF.
  $("#printButton").addEventListener("click", () => window.print());
  $("#backTop").addEventListener("click", (event) => {
    event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
