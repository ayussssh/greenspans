/*
  Rotaract Club of Thane Greenspans: site content.
  Edit this file and refresh the page. There is no build step.

  - Leave a value as "" and the site shows "To be added" in its place.
  - Dates: write them as "YYYY-MM-DD" (e.g. "2026-08-15"); the site shows 15/08/2026.
  - Images: put the files in images/ and write the path, e.g. "images/members/rishi-kotak.jpg".
    Keep them small: hero slides 1200 x 900 px (plus a -640 copy), team photos about 480 px square,
    project and gallery photos about 1000 px wide, saved as .jpg or .webp.
*/
window.CLUB = {
  rotaryYear: "2026–27",
  namePrefix: "Rtr.",   // shown before every member's name on the site ("Rtr. Rishi Kotak"); write names below without it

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

  // Images (the logo is images/brand/logo-black.png and images/brand/logo-white.png, used directly in index.html)
  // Hero slideshow: landscape 4:3 photos, each with a -640 copy next to it. The first one loads first; the rest
  // fade in every few seconds. alt = what's in the photo, for screen readers.
  heroImages: [
    { src: "images/hero/be-new-be-you-night-1200.jpg", alt: "Club members dressed up for an evening event under a Be New Be You banner" },
    { src: "images/hero/beach-clean-up-1200.jpg", alt: "Members and volunteers at a beach clean-up" },
    { src: "images/hero/children-certificates-1200.jpg", alt: "Members with a group of children holding certificates" },
    { src: "images/hero/arcade-outing-1200.jpg", alt: "Members on a club outing at an arcade" },
  ],

  // Numbers in the band under the hero, written the way they should show ("30+", "1,000+").
  // "{years}" is filled in with the years since the charter date. Delete a line to drop that number.
  stats: [
    { value: "50+", label: "Members" },
    { value: "200+", label: "Projects & events" },
    { value: "1,000+", label: "Lives impacted" },
    { value: "{years}", label: "Years of service" },
  ],

  // Avenues of service, shown as an expandable list in About. lead = who runs it this year.
  avenues: [
    { name: "Community Service", lead: "Rtr. Saumya Savla, with Rtr. Pratyush Sawant (Jt.)", blurb: "Hands-on projects for the people of Thane, from blood donation camps to festivals celebrated with the community." },
    { name: "Club Service", lead: "Rtr. Aliza Khan", blurb: "Socials, outings and celebrations that keep the club close-knit and make new members feel at home." },
    { name: "Career Development", lead: "Rtr. Pratyush Sawant", blurb: "Workshops and talks that build skills for work and life, like our Zero to Hero session on starting up with AI." },
    { name: "International Service", lead: "Rtr. Kartik Sharma", blurb: "Links with Rotaract clubs around the world: twin-club projects, exchanges and global causes." },
    { name: "Partners in Service", lead: "Rtr. Saloni Limaye", blurb: "Working hand in hand with the wider Rotary family, from our Rotary club to Interact and other Rotaract clubs." },
    { name: "Sports", lead: "Rtr. Asmit Sule", blurb: "Turf games, tournaments and inter-club matches. Come for the game, stay for the people." },
    { name: "Public Image", lead: "Rtr. Asmit Sule (PR & Marketing), Rtr. Trisha Bhattacharyee (Editorial), Rtr. Garima Sharma (Social Media), Rtr. Tanvi Chitre (Digital Communication)", blurb: "Telling the club's story: public relations, editorial, social media and digital communication." },
  ],

  // Core team, shown in this order. Whoever has role "President" also shows in "Club at a glance".
  // Add a photo by writing its path, e.g. photo: "images/members/rishi-kotak.jpg". photoLarge (optional) is a taller
  // portrait used for the president's big card.
  coreTeam: [
    { name: "Rishi Kotak", role: "President", photo: "images/members/rishi-kotak.jpg", photoLarge: "images/members/rishi-kotak-tall.jpg" },
    { name: "Yash Surve", role: "Vice President", photo: "images/members/yash-surve.jpg" },
    { name: "Saloni Limaye", role: "Secretary", photo: "images/members/saloni-limaye.jpg" },
    { name: "Kanak Gupte", role: "Training, Revival and Sustenance Chair", photo: "images/members/kanak-gupte.jpg" },
    { name: "Heet Jain", role: "Finance Chair", photo: "images/members/heet-jain.jpg" },
    { name: "Shrey Panchamia", role: "Sergeant-at-Arms", photo: "images/members/shrey-panchamia.jpg" },
    { name: "Ayush Jain", role: "Club Mentor", photo: "images/members/ayush-jain.jpg" },
  ],

  // Board of Directors, shown in this order.
  board: [
    { name: "Saumya Savla", role: "Community Service", photo: "images/members/saumya-savla.jpg" },
    { name: "Pratyush Sawant", role: "Career Development & Jt. Community Service", photo: "images/members/pratyush-sawant.jpg" },
    { name: "Trisha Bhattacharyee", role: "Editorial Director", photo: "images/members/trisha-bhattacharyee.jpg" },
    { name: "Asmit Sule", role: "Public Relations & Marketing and Sports", photo: "images/members/asmit-sule.jpg" },
    { name: "Kartik Sharma", role: "International Service Director", photo: "images/members/kartik-sharma.jpg" },
    { name: "Saloni Limaye", role: "Partners in Service", photo: "images/members/saloni-limaye.jpg" },
    { name: "Garima Sharma", role: "Social Media Director", photo: "images/members/garima-sharma.jpg" },
    { name: "Tanvi Chitre", role: "Digital Communication", photo: "images/members/tanvi-chitre.jpg" },
    { name: "Aliza Khan", role: "Club Service", photo: "images/members/aliza-khan.jpg" },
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
    { src: "images/gallery/neon-cafe-hangout-900.jpg", full: "images/gallery/neon-cafe-hangout-1600.jpg", alt: "Members together at a neon-lit café", caption: "" },
    { src: "images/gallery/turf-meetup-900.jpg", full: "images/gallery/turf-meetup-1600.jpg", alt: "A big group of members and friends on a sports turf", caption: "" },
    { src: "images/gallery/beach-clean-up-900.jpg", full: "images/gallery/beach-clean-up-1600.jpg", alt: "Members and volunteers at a beach clean-up", caption: "" },
    { src: "images/gallery/children-certificates-900.jpg", full: "images/gallery/children-certificates-1600.jpg", alt: "Members with children holding certificates", caption: "" },
    { src: "images/gallery/arcade-outing-900.jpg", full: "images/gallery/arcade-outing-1600.jpg", alt: "Members on a club outing at an arcade", caption: "" },
    { src: "images/gallery/traffic-police-visit-900.jpg", full: "images/gallery/traffic-police-visit-1600.jpg", alt: "Members with traffic police officers", caption: "" },
    { src: "images/gallery/supplies-drive-900.jpg", full: "images/gallery/supplies-drive-1600.jpg", alt: "Members gathered indoors with bags of supplies", caption: "" },
    { src: "images/gallery/flower-wall-evening-900.jpg", full: "images/gallery/flower-wall-evening-1600.jpg", alt: "Members at an evening event in front of a flower wall", caption: "" },
    { src: "images/gallery/by-the-sea-900.jpg", full: "images/gallery/by-the-sea-1600.jpg", alt: "Members by the sea", caption: "" },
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
    { src: "images/gallery/helmet-ride-900.jpg", full: "images/gallery/helmet-ride-1600.jpg", alt: "Four members in helmets and riding gloves", caption: "" },
    { src: "images/gallery/rabodi-police-station-900.jpg", full: "images/gallery/rabodi-police-station-1600.jpg", alt: "Members with police officers outside Rabodi Police Station", caption: "" },
  ],
};
