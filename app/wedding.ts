export const wedding = {
  firstName: "Lucia",
  secondName: "Matteo",
  initials: ["L", "M"],
  date: { iso: "2027-06-12", label: "Saturday, 12 June 2027", short: "12 June 2027" },
  location: "Lake Como, Italy",
  venue: "Villa del Balbianello",
  address: "Via Guido Monzino, 1 · Lenno, Italy",
  directions: "https://www.google.com/maps/search/?api=1&query=Villa+del+Balbianello+Lenno",
  replyBy: { iso: "2027-05-15", label: "15 May 2027" },
  schedule: [
    { time: "15:30", label: "3:30 pm", name: "Guest arrival", detail: "Join us in the garden before the ceremony." },
    { time: "16:00", label: "4:00 pm", name: "Ceremony", detail: "The vows in the garden." },
    { time: "17:00", label: "5:00 pm", name: "Aperitivo", detail: "A toast overlooking the lake." },
    { time: "18:30", label: "6:30 pm", name: "Dinner & dancing", detail: "Dinner on the terrace, then music." },
  ],
  questions: [
    { question: "What should I wear?", answer: "Garden formal. The paths are stone and gravel, so block heels or flats are a good choice." },
    { question: "When should I arrive?", answer: "Please arrive about 30 minutes before the ceremony so you have time to find your seat." },
    { question: "How do I share a dietary requirement?", answer: "Add any allergies or dietary requirements in the RSVP note." },
  ],
} as const;
