import type { Content } from '@/types/content'

export default {
  tape: 'reviews',
  title: 'What customers say',
  lead: 'Reviews from our Google Maps listing. Originally written in Russian, translated by us.',
  stars: 'Rating: {value} out of 5',
  translated: 'translated from Russian',
  allReviews: 'All reviews on Google',
  writeReview: 'Leave a review',
  items: {
    igorFender:
      'I liked the attitude towards the customer, the timing and the price/quality of the paint job. I had a fender straightened and painted on my car. The guys did a great job, the repair is high quality and the colour matches. I recommend this shop!',
    vetalFullPaint: 'I had a full respray. Great car service in Batumi.',
    kvPolish:
      'We had the body polished and a spot repair done. Everything turned out great, the car looks much better! Quality work, no delays, just as agreed. Thanks to the guys, a pleasure to deal with)',
    aliaksandrDoor:
      'Very fast and high-quality work (they answered my request in the middle of the night). Very customer-oriented',
    smotrilvanaBumper: 'They did the bumper on time and painted it very well.',
    dmWheels:
      'I had my wheels and calipers painted, and they also painted some interior parts. Happy with everything, good work, I recommend them',
    maxAntiRain:
      'I had water spots removed from the glass and a rain repellent applied. Everything was done well, driving in the rain is easier now…',
    viktoriaFender: 'They painted the fender perfectly!',
  },
} satisfies Content['reviews']
