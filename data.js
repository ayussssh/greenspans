/*
  Rotaract Club of Thane Greenspans: site content.
  Edit this file and refresh the page. There is no build step.

  - Leave a value as "" and the site shows "To be added" in its place.
  - Dates: write them as "YYYY-MM-DD" (e.g. "2026-08-15"); the site shows 15/08/2026.
  - Images: put the files in images/ and write the path, e.g. "images/board/president.jpg".
    Keep them small: hero about 1600 px wide, board photos about 600 px square,
    project and gallery photos about 1000 px wide, saved as .jpg or .webp.
*/
window.CLUB = {
  rotaryYear: "2026–27",

  // About the club
  chartered: "2021-08-15",   // YYYY-MM-DD; shown as "15/08/2021 · 5 years ago" (the years update by themselves)
  sponsor: "Rotary Club of Thane Greenspans",
  meetings: "Every weekend! Sometimes an event, sometimes just chai and catch-up.",
  venue: "No fixed spot. Usually somewhere around Meadows, Manpada, Thane.",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Meadows%2C%20Manpada%2C%20Thane",

  // Contact and links
  email: "rcthanegreenspans7@gmail.com",
  phone: "+91 70450 75006",
  whatsapp: "917045075006",   // number with country code, digits only; the WhatsApp button is hidden while empty
  contactForm: "https://docs.google.com/forms/d/e/1FAIpQLSeBEVEk2ddRS6nTZwyHXxhfghvnApOgik3YaF38FyoshvtEHQ/viewform",
  social: {
    instagram: "https://www.instagram.com/rcthanegreenspans/",
    linkedin: "",
    facebook: "",
    youtube: "",
  },

  // Images (the logo is images/logo-black.png and images/logo-white.png, used directly in index.html)
  heroImage: "images/hero-1200.jpg",   // club group photo, landscape; needs a -640 copy next to it (currently the big group on the turf)

  // Core team, shown in this order. Whoever has role "President" also shows in "Club at a glance".
  // Add a photo by writing its path, e.g. photo: "images/team/rishi-kotak.jpg"
  coreTeam: [
    { name: "Rishi Kotak", role: "President", photo: "images/team/rishi-kotak.jpg" },
    { name: "Yash Surve", role: "Vice President", photo: "images/team/yash-surve.jpg" },
    { name: "Saloni Limaye", role: "Secretary", photo: "images/team/saloni-limaye.jpg" },
    { name: "Kanak Gupte", role: "Training, Revival and Sustenance Chair", photo: "images/team/kanak-gupte.jpg" },
    { name: "Heet Jain", role: "Finance Chair", photo: "images/team/heet-jain.jpg" },
    { name: "Shrey Panchamia", role: "Sergeant-at-Arms", photo: "images/team/shrey-panchamia.jpg" },
    { name: "Ayush Jain", role: "Club Mentor", photo: "images/team/ayush-jain.jpg" },
  ],

  // Board of Directors, shown in this order.
  board: [
    { name: "Saumya Savla", role: "Community Service", photo: "images/team/saumya-savla.jpg" },
    { name: "Pratyush Sawant", role: "Career Development & Jt. Community Service", photo: "images/team/pratyush-sawant.jpg" },
    { name: "Trisha Bhattacharyee", role: "Editorial Director", photo: "" },
    { name: "Asmit Sule", role: "Public Relations & Marketing and Sports", photo: "" },
    { name: "Kartik Sharma", role: "International Service Director", photo: "images/team/kartik-sharma.jpg" },
    { name: "Saloni Limaye", role: "Partner in Service", photo: "images/team/saloni-limaye.jpg" },
    { name: "Garima Sharma", role: "Social Media Director", photo: "images/team/garima-sharma.jpg" },
    { name: "Tanvi Chitre", role: "Digital Communication", photo: "images/team/tanvi-chitre.jpg" },
    { name: "Aliza Khan", role: "Club Service", photo: "images/team/aliza-khan.jpg" },
  ],

  // Other members (not on the core team or board): just names, in any order (the site sorts them A–Z).
  // While this is empty, the "Our members" box is hidden.
  members: [
  ],

  // Projects & events. Once dates are filled in, the site sorts by date (newest first) and future dates get an
  // "Upcoming" badge; without dates they show in this order.
  // Images ending in -1200.jpg also need a -640.jpg copy next to them (the site picks the right size).
  projects: [
    { title: "Aloha – Installation", date: "", avenue: "", blurb: "", image: "images/projects/aloha-installation-1200.jpg", link: "" },
    { title: "Scatterball Showdown", date: "", avenue: "", blurb: "", image: "images/projects/scatterball-showdown-1200.jpg", link: "" },
    { title: "Petal of Togetherness", date: "", avenue: "", blurb: "", image: "images/projects/petal-of-togetherness-1200.jpg", link: "" },
    { title: "Diwali with Greenspans", date: "", avenue: "", blurb: "", image: "images/projects/diwali-with-greenspans-1200.jpg", link: "" },
    { title: "Drop by Drop", date: "", avenue: "", blurb: "", image: "images/projects/drop-by-drop-1200.jpg", link: "" },
    { title: "Zero to Hero – Start-up with AI", date: "", avenue: "", blurb: "", image: "images/projects/zero-to-hero-1200.jpg", link: "" },
    { title: "Blood Donation Camp", date: "", avenue: "", blurb: "", image: "images/projects/blood-donation-camp-1200.jpg", link: "" },
    { title: "Rakhi with Rakshaks", date: "", avenue: "", blurb: "", image: "images/projects/rakhi-with-rakshaks-1200.jpg", link: "" },
    { title: "Ghar Ghar Ganpati", date: "", avenue: "", blurb: "", image: "images/projects/ghar-ghar-ganpati-1200.jpg", link: "" },
    { title: "Garba", date: "", avenue: "", blurb: "", image: "images/projects/garba-1200.jpg", link: "" },
    { title: "Seva Setu", date: "", avenue: "", blurb: "", image: "images/projects/seva-setu-1200.jpg", link: "" },
    { title: "Explore 3142", date: "", avenue: "", blurb: "", image: "images/projects/explore-3142-1200.jpg", link: "" },
    { title: "Unplugged", date: "", avenue: "", blurb: "", image: "images/projects/unplugged-1200.jpg", link: "" },
  ],

  // Photo gallery, shown in this order. src = small copy (polaroid), full = large copy (opens on tap),
  // alt = what's in the photo (for screen readers), caption = optional text under the polaroid.
  gallery: [
    { src: "images/gallery/moment-1-900.jpg", full: "images/gallery/moment-1-1600.jpg", alt: "A big group of members and friends on a sports turf", caption: "" },
    { src: "images/gallery/moment-2-900.jpg", full: "images/gallery/moment-2-1600.jpg", alt: "Members and volunteers at a beach clean-up", caption: "" },
    { src: "images/gallery/moment-3-900.jpg", full: "images/gallery/moment-3-1600.jpg", alt: "Members with children holding certificates", caption: "" },
    { src: "images/gallery/moment-4-900.jpg", full: "images/gallery/moment-4-1600.jpg", alt: "Members on a club outing at an arcade", caption: "" },
    { src: "images/gallery/moment-5-900.jpg", full: "images/gallery/moment-5-1600.jpg", alt: "Members with traffic police officers", caption: "" },
    { src: "images/gallery/moment-6-900.jpg", full: "images/gallery/moment-6-1600.jpg", alt: "Members gathered indoors with bags of supplies", caption: "" },
    { src: "images/gallery/moment-7-900.jpg", full: "images/gallery/moment-7-1600.jpg", alt: "Members at an evening event in front of a flower wall", caption: "" },
    { src: "images/gallery/moment-8-900.jpg", full: "images/gallery/moment-8-1600.jpg", alt: "Members by the sea", caption: "" },
    { src: "images/gallery/aloha-installation-900.jpg", full: "images/gallery/aloha-installation-1600.jpg", alt: "Aloha – Installation", caption: "Aloha – Installation" },
    { src: "images/gallery/scatterball-showdown-900.jpg", full: "images/gallery/scatterball-showdown-1600.jpg", alt: "Scatterball Showdown", caption: "Scatterball Showdown" },
    { src: "images/gallery/petal-of-togetherness-900.jpg", full: "images/gallery/petal-of-togetherness-1600.jpg", alt: "Petal of Togetherness", caption: "Petal of Togetherness" },
    { src: "images/gallery/diwali-with-greenspans-900.jpg", full: "images/gallery/diwali-with-greenspans-1600.jpg", alt: "Diwali with Greenspans", caption: "Diwali with Greenspans" },
    { src: "images/gallery/drop-by-drop-900.jpg", full: "images/gallery/drop-by-drop-1600.jpg", alt: "Drop by Drop", caption: "Drop by Drop" },
    { src: "images/gallery/blood-donation-camp-900.jpg", full: "images/gallery/blood-donation-camp-1600.jpg", alt: "Blood Donation Camp", caption: "Blood Donation Camp" },
    { src: "images/gallery/rakhi-with-rakshaks-900.jpg", full: "images/gallery/rakhi-with-rakshaks-1600.jpg", alt: "Rakhi with Rakshaks", caption: "Rakhi with Rakshaks" },
    { src: "images/gallery/ghar-ghar-ganpati-900.jpg", full: "images/gallery/ghar-ghar-ganpati-1600.jpg", alt: "Ghar Ghar Ganpati", caption: "Ghar Ghar Ganpati" },
    { src: "images/gallery/garba-900.jpg", full: "images/gallery/garba-1600.jpg", alt: "Garba", caption: "Garba" },
    { src: "images/gallery/seva-setu-900.jpg", full: "images/gallery/seva-setu-1600.jpg", alt: "Seva Setu", caption: "Seva Setu" },
    { src: "images/gallery/explore-3142-900.jpg", full: "images/gallery/explore-3142-1600.jpg", alt: "Explore 3142", caption: "Explore 3142" },
    { src: "images/gallery/unplugged-900.jpg", full: "images/gallery/unplugged-1600.jpg", alt: "Unplugged", caption: "Unplugged" },
  ],
};
