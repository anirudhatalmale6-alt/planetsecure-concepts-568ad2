/* PlanetSecure concept demos - shared content (wording taken from planetsecure.net) */
window.PS = {
  phone: '850.278.6226',
  tel: '8502786226',
  email: 'info@planetsecure.net',
  address: ['5008 US HWY 98 W, Unit 3', 'Santa Rosa Beach, Florida 32459'],
  hours: 'Monday – Friday, 8am – 4pm',
  social: {
    instagram: 'https://www.instagram.com/planetsecure30a/',
    facebook: 'https://www.facebook.com/PlanetSecure/',
    linkedin: 'https://www.linkedin.com/company/planet-secure',
    review: 'https://g.page/r/CdZfs0IuhKEgEAI/review'
  },
  services: [
    { id: 'surveillance', name: 'Surveillance', groups: ['home', 'business'], chapter: 'surveillance', img: 'cam',
      tag: 'Keep an eye on what matters, from anywhere',
      blurb: 'HD cameras that watch over your home, family and boat dock 24/7. Check in live from your phone, whether you are at work or on vacation.',
      lists: [
        ['What we install', ['HD indoor and outdoor cameras', 'Video doorbells', 'Network video recorders (NVRs)']],
        ['What we handle', ['Walkthrough of your property to find blind spots and entry points', 'Camera placement for full coverage of doors, driveway, yard and dock', 'Wiring, mounting and app setup on your phone']],
        ['What your system can do', ['Show live and recorded video from anywhere', 'Send motion alerts to your phone', 'See in the dark with night vision', 'Talk to visitors through two-way audio', 'Save recordings to the cloud']],
        ['After installation', ['Hands-on training for the whole family', 'Ongoing support and maintenance', 'More cameras whenever you need them']]
      ] },
    { id: 'alarms', name: 'Alarm Systems', groups: ['home', 'business'], chapter: 'surveillance', img: 'cam',
      tag: 'Intelligent security, monitored 24/7',
      blurb: 'Protect your property with 24/7 professional alarm monitoring, fast response times and high-quality cameras that capture important details like faces and license plates.',
      lists: [
        ['Highlights', ['24/7 professional monitoring', 'Fast response times', 'Pairs with your cameras for instant alerts', 'Low Price Leader']],
        ['Home automation add-ons', ['Water disaster sensors', 'Smoke and carbon monoxide detectors', 'Smart outlets']]
      ] },
    { id: 'access', name: 'Access Control, Gates & Fences', groups: ['home', 'business'], chapter: 'access', img: 'gate',
      tag: 'Convenience, peace of mind and curb appeal',
      blurb: 'From private homes and gated communities to offices and commercial properties, we provide smart access control designed for convenience, peace of mind and curb appeal.',
      lists: [
        ['What we install', ['Gate operators and smart gates', 'Key card and keypad readers', 'Fences and entry systems']],
        ['What it does', ['Open the gate from your phone', 'Give guests and staff their own access', 'See who came and went, and when']]
      ] },
    { id: 'lighting', name: 'Smart Lighting', groups: ['home', 'business'], chapter: 'lighting', img: 'keypad',
      tag: 'Brighter spaces. Lower bills.',
      blurb: 'Set the perfect mood with lighting you can dim, schedule and control from anywhere. Energy-efficient LEDs lower your power bill and last for years.',
      lists: [
        ['What you get', ['Elegant keypads and dimmers', 'Scenes for every moment of the day', 'Schedules and control from anywhere', 'Energy-efficient LED lighting']]
      ] },
    { id: 'shades', name: 'Motorized Shades & Drapery', groups: ['home', 'business'], chapter: 'shades', img: 'shades',
      tag: 'Comfort at the touch of a button',
      blurb: 'Open and close your shades with a tap, a voice command or an automatic schedule. Motorized window treatments add privacy, protect your interiors from sun damage and help cut energy costs.',
      lists: [
        ['Why clients love them', ['Tap, voice or schedule control', 'Privacy on demand', 'Protects floors and furniture from sun damage', 'Helps cut energy costs']]
      ] },
    { id: 'josh', name: 'Josh.ai', groups: ['home'], chapter: 'josh', img: 'tv',
      tag: 'Your whole home, one voice away',
      blurb: 'Your all-in-one whole-home interface, designed for luxury homes. Effortlessly control lights, shades, music and more through an intuitive interface. Try it live in our showroom.',
      lists: [
        ['Control it all', ['Lights and shades', 'Music in every room', 'TV and home theater', 'Scenes like “movie time” or “good night”']]
      ] },
    { id: 'tv', name: 'TVs, Audio & Visual', groups: ['home', 'business'], chapter: 'josh', img: 'tv',
      tag: 'Big sound. Clean installs.',
      blurb: 'Enjoy crystal-clear sound and stunning picture in every room, from home theaters to conference rooms. We design, install and hide the wiring for a clean, professional finish.',
      lists: [
        ['What we install', ['TVs and frame TVs', 'Home theaters with Dolby surround sound', 'Sonos and whole-home audio', 'Conference room A/V for businesses']]
      ] },
    { id: 'wifi', name: 'WiFi & Networking', groups: ['home'], chapter: 'wifi', img: 'wifi',
      tag: 'Strong signal. Every room.',
      blurb: 'Say goodbye to dead zones and dropped connections. We design and install fast, secure networks that give you reliable coverage across your whole property.',
      lists: [
        ['What you get', ['Whole-property coverage', 'Fast, secure networks', 'No more dead zones', 'Support when you need it']]
      ] },
    { id: 'fiber', name: 'Fiber / Data Cabling', groups: ['home', 'business'], chapter: 'wifi', img: 'wifi',
      tag: 'Built right from the start.',
      blurb: 'A strong network starts with the right wiring. Our structured cabling and fiber installations give you fast, reliable connections that are organized and ready for future upgrades.',
      lists: [
        ['What we do', ['Structured cabling', 'Fiber installations', 'Organized, labeled and ready for future upgrades']]
      ] },
    { id: 'ev', name: 'Hybrid & EV Chargers', groups: ['home', 'business'], chapter: 'ev', img: 'ev',
      tag: 'Charge where you park.',
      blurb: 'Charge your electric or hybrid vehicle quickly and safely at home or at work. We handle the installation from start to finish, including the electrical setup.',
      lists: [
        ['What we handle', ['Charger selection', 'Electrical setup', 'Installation start to finish']]
      ] },
    { id: 'outdoor', name: 'Outdoor Living', groups: ['home'], chapter: 'outdoor', img: 'outdoor',
      tag: 'Made for Emerald Coast evenings',
      blurb: 'Weatherproof entertainment complete with outdoor kitchen solutions featuring grills, pizza ovens and fire pits from Summerfest, creating the perfect setting for entertaining and enjoying the outdoors.',
      lists: [
        ['What we create', ['Outdoor kitchens', 'Grills, pizza ovens and fire pits', 'Weatherproof TVs and audio']]
      ] },
    { id: 'landscape', name: 'Landscape Audio & Lighting', groups: ['home'], chapter: 'outdoor', img: 'outdoor',
      tag: 'Your yard, after dark',
      blurb: 'Transform your outdoor spaces with custom audio and lighting, including uplighting, downlighting, driveway illumination and vibrant color options.',
      lists: [
        ['What we install', ['Uplighting and downlighting', 'Driveway illumination', 'Color lighting', 'Landscape speakers']]
      ] }
  ],
  clients: {
    'Restaurants & businesses': ["Disco's Pizza", 'Duplin Winery', 'The Aesthetic Clinique', 'Blue Mountain Creamery', "Stinky's Fish Camp", "Stinky's Bait Shack", 'Red Fish Taco', 'City Food Hall - Destin', 'Saltwater Grill', "Edward's Fine Food and Wine", "George's at Alys Beach", 'LaCo Latin Coastal Kitchen', 'Shades', 'Shaka Sushi Bar', 'La Crema', 'Amici Italian Restaurant', "Otto's Car Wash", 'US Gold Gymnastics', 'Coastline Custom Builders', 'Division 5 Steel'],
    'Communities & resorts': ['Rosemary Beach HOA', 'Watersound HOA', 'The Association at Gulf Place', 'Splash RV Resort and Waterpark'],
    'Public': ['Northwest Florida Beaches International Airport', 'Crestview Housing Authority', 'Bay County Corrections Prison', 'South Walton Fire Department']
  }
};

window.PS.about = {
  title: 'Built around your needs. Powered by precision.',
  text: 'Planet Secure is a full-service technology integration company serving homes and businesses across Northwest Florida. We design and install security, smart home, entertainment and networking systems, all tailored to the way you live and work.',
  mission: [
    ['Secure what matters', 'We protect what is important to you, from your family and home to your business and property.'],
    ['Live smarter', 'We simplify everyday life with thoughtful technology that is easy to use and built to last.'],
    ['Waste less', 'We improve energy efficiency so your property uses less and costs less to run.']
  ],
  process: [
    ['Free Consultation', ['Assess your property & current systems', 'Identify your needs & goals', 'Plan for future upgrades and potential challenges']],
    ['Design & Planning', ['Create a customized system design', 'Plan new installations and system upgrades', 'Integrate security, lighting, audio & automation']],
    ['Installation', ['Expert installation with attention to every detail', 'Quality workmanship & reliable performance', 'Seamless integration for easy, intuitive control']],
    ['Training', ['Learn how to use your new systems', 'Understand key features & controls', 'Feel confident managing your technology']],
    ['Maintenance', ['Prevent issues before they arise', 'Minimize downtime & unexpected costs', 'Preventative & corrective maintenance plans']]
  ],
  showroom: 'Technology is easier to choose when you can try it first. Stop by our Santa Rosa Beach showroom and see our systems working in a real space. Talk to Josh.ai and watch the lights, shades and music respond. Feel the impact of immersive Dolby surround sound. Hear the difference Sonos speakers make.'
};
window.PS.limeguard = {
  headline: 'Most jobsite cameras tell you what happened. LimeGuard does something about it.',
  points: ['Live overnight monitoring', 'Around the clock on weekends', 'Solar powered, no hookups'],
  steps: [
    ['It notices', 'Smart analytics flag movement on your site after the crew has gone home.'],
    ['A real person looks', 'A live monitor is alerted and checks the cameras in real time. No waiting for someone to review footage later.'],
    ['They speak up', 'A voice from the unit lets whoever is there know they are being watched, right then.']
  ],
  why: [
    ['Solar powered', 'No temporary power, no trenching, no cords across the lot.'],
    ['Hard to miss', 'That bright lime green tells anyone pulling up that this site is watched.'],
    ['A fraction of a guard', 'Live eyes on your site overnight for far less than a full-time security guard.'],
    ['Moves with the job', 'We install it on your site, and one relocation is included.'],
    ['Designed right here', 'Built by Planet Secure, a family business protecting Emerald Coast properties since 2009.'],
    ['A local team that answers', 'Questions go to people you can meet on site, not a call center three states away.']
  ],
  coverage: [['Mon–Thu', '12 hours overnight'], ['Fri', 'From Friday evening'], ['Sat & Sun', '24 hours']]
};
