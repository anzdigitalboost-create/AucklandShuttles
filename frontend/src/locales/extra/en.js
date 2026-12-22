// English copy added with the pricing page, the day-trip links and the
// airport, cruise and Hobbiton additions. Source of truth for this folder.
// English area copy lives in data/areas.js, so there is no `areas` export here.
export default {
  nav: { dayTrips: 'Day Trips' },
  footer: { pricing: 'How Pricing Works' },
  home: {
    tripsEyebrow: 'Beyond Auckland',
    tripsTitle: 'Private Day Trips from Auckland',
    tripsText: 'Charter a vehicle and driver for a day at Hobbiton, Rotorua, the Waitomo Caves or Matakana.',
    tripsLink: 'See all day trips',
  },
  airport: {
    doorEyebrow: 'Door to door',
    doorTitle: 'A Door-to-Door Airport Shuttle, Both Ways',
    doorText: 'Door to door means exactly that: from your front door to the terminal door, or from arrivals to your front door, in one vehicle. No shared pickups on the way, no bus stop and no car park transfer.',
    priceLink: 'See how the price is worked out',
    howEyebrow: "How it works",
    howTitle: "Booking an Auckland Airport Shuttle",
    how: [
      { title: "Enter your trip", text: "Your address, the terminal, the date and time, and how many are travelling. Add your flight number." },
      { title: "See the fixed price", text: "The price for the whole vehicle is shown before you pay by card." },
      { title: "We follow your flight", text: "For arrivals we track the flight, so your driver is there when you land, early or late." },
      { title: "Door to door", text: "One vehicle between your address and the terminal, with no other passengers on board." },
    ],
    compareEyebrow: "Your options",
    compareTitle: "Airport Shuttle, Taxi or Bus?",
    compareText: "There are several ways to travel between Auckland Airport and the city. This is how a private shuttle differs.",
    compare: [
      { title: "Shared shuttle", text: "Sold by the seat and shared with other travellers, so it calls at other addresses. Ours is booked for your group only and goes direct." },
      { title: "Taxi or rideshare", text: "Priced on the day, by meter or by app. Our price is fixed when you book, and a van carries up to 11 people with their bags." },
      { title: "Bus and train", text: "These run to a timetable between set stops, so you make your own way at each end. We go from your door to the terminal door." },
    ],
    moreFaqs: [
      { q: "How much is a shuttle from Auckland Airport to the city?", a: "It depends on your address and the size of your group. Enter the trip on the booking page to see the fixed price for the whole vehicle before you pay." },
      { q: "Do I need to book an airport shuttle in advance?", a: "Yes. Online booking closes 24 hours before pickup. For a pickup sooner than that, call 022 355 2808." },
      { q: "What flight details do you need?", a: "Your flight number. It is required for airport trips, so we can track the flight and time the pickup around it." },
      { q: "How many passengers and bags can you take?", a: "Up to 11 passengers in one van. Tell us the number of bags when you book, and a luggage trailer is added when needed." },
    ],
  },
  hobbitonFaqs: [
    { q: 'Is there a bus from Auckland to Hobbiton?', a: 'Coach day tours run from Auckland on fixed timetables, with seats sold per person. A private shuttle is priced per vehicle and leaves when you choose, which suits families and groups travelling together.' },
  ],
  cruiseFaqs: [
    { q: 'Can we book a day trip while the ship is in port?', a: 'Yes. We can collect you from the cruise terminal for a private day trip and have you back before all-aboard. Matakana suits a shorter port day; Hobbiton needs a full day. Call us to check the timing against your ship.' },
    { q: 'We fly in the day before the cruise. Can you take us to a hotel first?', a: 'Yes. Book the airport to your hotel as one trip and the hotel to the cruise terminal as another, each at its own fixed price.' },
  ],
  pricing: {
    metaTitle: 'Auckland Shuttle Prices — How Our Fixed Pricing Works',
    metaDesc: 'How Auckland Shuttles prices a trip: one fixed price worked out from your addresses and group size, shown before you pay. No meter, no surge pricing, free child seats.',
    eyebrow: 'Fixed prices, shown before you pay',
    title: 'How Our Shuttle',
    accent: 'Prices Work',
    lead: 'Every trip has one fixed price, worked out from your pickup and drop-off addresses and shown on the booking page before you pay. No meter and no surge pricing.',
    factorsEyebrow: 'What the price is based on',
    factorsTitle: 'What Goes Into Your Price',
    factors: [
      { title: 'Distance', text: 'The price is calculated from the driving distance between your two addresses, so a short trip costs less than a long one.' },
      { title: 'Group size and luggage', text: 'Passenger and bag numbers decide which size of vehicle we send. A larger vehicle costs more than a smaller one.' },
      { title: 'Per vehicle, not per seat', text: 'You book the whole vehicle for your group, so the cost is shared between everyone on board.' },
      { title: 'Night pickups', text: 'Pickups from 11pm to 5:59am carry a night surcharge of $10 to $20 per trip, depending on vehicle size, shown in the price before you pay.' },
      { title: 'Free child seats', text: 'Infant, child and booster seats are provided at no charge when requested at booking.' },
      { title: 'The total, up front', text: 'The price on the booking page is the total you pay by card, including GST.' },
    ],
    stepsEyebrow: 'Three steps',
    stepsTitle: 'How to See Your Price',
    steps: [
      { title: 'Enter your trip', text: 'Type your pickup and drop-off addresses, the date and time, and your passenger and bag numbers.' },
      { title: 'See the fixed price', text: 'The price appears straight away. Add a return trip to see both legs together.' },
      { title: 'Book and pay online', text: 'Pay securely by card and your confirmation arrives by email.' },
    ],
    faqTitle: 'Pricing FAQs',
    faqs: [
      { q: 'How much is a shuttle to Auckland Airport?', a: 'It depends on your address and group size, so we do not publish a price list. Enter your trip on the booking page and the fixed price appears in seconds, with no obligation to book.' },
      { q: 'Is the price per person?', a: 'No. You are quoted one price for your whole group. Passenger and bag numbers affect it because they decide which vehicle you need.' },
      { q: 'Will the price change after I book?', a: 'No. The price you pay at booking is fixed, and traffic on the day does not change it.' },
      { q: 'What if I need to cancel?', a: 'Cancel more than 24 hours before pickup for a refund, less the card processing fee. Email or call us with your booking reference.' },
    ],
    ctaTitle: 'See Your Fixed Price Now',
  },
}
