export const clinic = {
  name: "New President Optical House",
  shortName: "New President Optical",
  tagline: "Prescription glasses. Ready in 10 minutes.",
  url: "https://newpresidentoptical.com",
  yearsInBasavanagudi: 20,
  address: {
    line1: "Aradhya Complex, 21/1, Vanivilas Rd",
    line2: "near National College, Basavanagudi",
    city: "Bengaluru",
    state: "Karnataka",
    zip: "560004",
  },
  geo: {
    lat: 12.9483,
    lng: 77.5718,
  },
  rating: {
    score: 4.8,
    count: 233,
  },
  hours: [
    { day: "Mon", open: "10:00", close: "20:30" },
    { day: "Tue", open: "10:00", close: "20:30" },
    { day: "Wed", open: "10:00", close: "20:30" },
    { day: "Thu", open: "10:00", close: "20:30" },
    { day: "Fri", open: "10:00", close: "20:30" },
    { day: "Sat", open: "10:00", close: "20:30" },
    { day: "Sun", open: null, close: null },
  ],
  brands: ["ADIDAS", "CR7", "Ralph Lauren", "Emporio Armani", "Vogue", "Oakley"],
  services: [
    {
      title: "Eye testing",
      detail: "Quick, accurate refraction by trained staff.",
    },
    {
      title: "Frame selection",
      detail: "Big branded wall to try, no rush.",
    },
    {
      title: "Lens fitting",
      detail: "Cut, fitted, ready in about 10 minutes.",
    },
    {
      title: "Sunglasses",
      detail: "Sport and classic styles from top names.",
    },
    {
      title: "Delivery & pickup",
      detail: "In-store, delivery, and on-site services.",
    },
  ],
  reviews: [
    {
      quote:
        "Got my specs with power in 10 minutes. Good collection, fast service, good pricing.",
      name: "Rahul S.",
      stars: 5,
    },
    {
      quote:
        "Staff has good knowledge about the products. Ambience is very pleasant.",
      name: "Priya M.",
      stars: 5,
    },
    {
      quote:
        "A customer for more than 20 years. Recently visited the renovated store and bought Ralph Lauren and Emporio Armani frames.",
      name: "Anand K.",
      stars: 5,
    },
  ],
  payments: ["Credit cards", "Debit cards", "NFC mobile payments"],
  accessibility: ["Wheelchair-accessible parking", "Wheelchair-accessible entrance"],
  serviceOptions: ["In-store shopping", "Delivery", "On-site services"],
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7963375.716342127!2d77.57185022943855!3d12.94834882763355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15edf6b63d4b%3A0xa422b83c55bc9ec7!2sNew%20President%20Optical%20House%20Basavanagudi!5e0!3m2!1sen!2sin!4v1782303173415!5m2!1sen!2sin",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=New+President+Optical+House+Basavanagudi&destination_place_id=ChIJSz22-O0VrjsRx57ZVTy4Iqc",
};

export type Clinic = typeof clinic;
