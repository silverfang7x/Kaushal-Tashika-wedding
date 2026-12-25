export const CONTENT = {
  gate: {
    coupleNames: 'Tashika & Kaushal',
    tapPrompt: 'Tap to open',
    scrollCue: 'scroll',
  },
  verses: {
    v1: '॥ श्री गणेशाय नमः ॥',
    v2: [
      'मंगलम् भगवान विष्णुः मंगलम् गरुडध्वजः।',
      'मंगलम् पुण्डरीकाक्षः मंगलाय तनो हरिः॥',
    ],
    v3: [
      'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।',
      'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    ],
  },
  greeting: {
    salutation: 'Dear friends and family,',
    blessing:
      'With the boundless grace of the Almighty and the blessings of our ancestors',
  },
  bride: {
    label: 'Bride',
    name: 'Tashika Pandey',
    firstName: 'Tashika',
    lineage: [
      'Grand Daughter of Smt. Mithlesh Sharma &\nLate\u00A0Shri Ramprakash Sharma',
      'Daughter of Smt. Rajni Sharma &\nLate\u00A0Shri Ravindra Sharma',
    ],
  },
  groom: {
    label: 'Groom',
    name: 'Kaushal Tiwari',
    firstName: 'Kaushal',
    lineage: [
      'Grand Son of Late\u00A0Smt. Sushila Devi &\nLate\u00A0Shri Kameshwar Prasad Tiwari',
      'Son of Smt. Pratibha Tiwari &\nShri Anil Tiwari',
    ],
  },
  programme: {
    heading: 'Function List',
    date: 'Monday, 18 January 2027',
    events: [
      {
        title: 'Sangeet',
        date: '16th January 2027',
        time: '7:30 PM',
      },
      {
        title: 'Welcoming the Barat',
        date: '18th January 2027',
        time: '11:30 AM',
      },
      {
        title: 'Lunch Feast',
        date: '18th January 2027',
        time: '1:00 PM',
      },
    ],
  },
  venue: {
    heading: 'VENUES',
    name: 'Taj Khema',
    address: 'Near Taj Mahal, Dharmapuri Forest Colony, Tajganj, Agra',
    locations: [
      {
        label: 'Sangeet',
        name: 'Pyramid Hotel',
        address:
          'Fatehabad Rd, near Bikanerwala (opposite ITC Mughal), Tajganj, Agra, Uttar Pradesh 282001',
      },
      {
        label: 'Wedding',
        name: 'Taj Khema',
        address: 'Near Taj Mahal, Dharmapuri Forest Colony, Tajganj, Agra',
      },
    ],
    parkingHeading: 'ARRIVAL & PARKING',
    parkingSteps: [
      {
        label: 'Park Your Vehicle',
        body: 'Please park first at the designated parking near I Love Agra Viewpoint (follow the map & directions button below).',
      },
      {
        label: 'Golf Cart to Venue',
        body: 'Complimentary golf carts will be waiting at the parking area to take you directly to the Taj Khema entrance gate.',
      },
    ],
    assistanceHeading: 'NEED ASSISTANCE?',
    assistanceSubtext: 'For help with directions, parking, or golf cart transfers, call:',
    assistancePhones: [
      { label: '63984 82241', href: 'tel:+916398482241' },
      { label: '97192 44222', href: 'tel:+919719244222' },
    ],
    mapEmbedUrl:
      'https://maps.google.com/maps?q=I+LOVE+AGRA+photo+point,+Agra+-+Bah+Rd,+Basai+Khurd,+Tajganj,+Agra,+Uttar+Pradesh+282006&output=embed' as string,
    mapUrl: 'https://maps.app.goo.gl/ZNfi2ZFKf5ipQh7W7' as string,
  },
  signOff: 'With warm regards,',
  familySignOff: 'Sharma Family',
  creatorFooter: {
    prompt: 'Want a custom digital wedding invitation like this?',
    email: 'suryanshpandey603@gmail.com',
    phone: '+91 63984 82241',
  },
} as const;
