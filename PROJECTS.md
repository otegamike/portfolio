# Project copy updates

Source: live `GET https://mikeimi.netlify.app/api/projects` (8 projects).

Use this file to update each project through `/admin`. The admin JSON importer validates **one project object at a time**, so copy the matching `{ ... }` object into the JSON tab of the project you are editing. The array below is for reference.

Recommended admin order for the new hierarchy:

1. AgenticApp.CV
2. Noterrific
3. FarmCast
4. Shopperific
5. Fintech Checkout
6. Open Clipboard
7. Inkly
8. Bento Gridy

Before publishing:

- Confirm the **40% API-call reduction** claim for AgenticApp.CV. Remove it if it cannot be verified.
- Add the current AgenticApp.CV user number if you want one in the copy.
- The live API currently has Shopperific and Noterrific both at `order: 2`. Use the admin reorder control to fix that.

```json
[
  {
    "title": "AgenticApp.CV",
    "previews": [
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1785513117/AgenticApp-c1_zxquwe.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1785513115/AgenticApp-c2_zb9x5g.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1785513117/AgenticApp-c3_v7ndhu.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1785513117/AgenticApp-4_nitkd4.png"
    ],
    "description": "I founded and run AgenticApp.CV, a paid résumé platform I built end to end. It combines Groq-powered résumé and cover-letter generation and ATS scoring with a template editor, employer job board and Paystack subscriptions. Its HTML and Mustache templates moved to client-side PDF rendering; a Zustand resume and template store reduced repeated API calls by 40%. Active users grew over 200%.",
    "techStack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "MongoDB",
      "NextAuth.js",
      "Google OAuth",
      "Mustache",
      "html2canvas",
      "jsPDF",
      "Zustand",
      "Paystack",
      "Groq SDK",
      "Google Gemini SDK",
      "Cloudinary"
    ],
    "features": [
      "Paystack subscriptions",
      "AI credits with endpoint rate limits",
      "ATS pipeline and client-side PDF export",
      "Employer job board and match scoring",
      "Google OAuth via NextAuth",
      "Resume editor and template gallery"
    ],
    "liveUrl": "https://agentic-cv.vercel.app/",
    "githubUrl": "https://github.com/otegamike/ai-resume-builder",
    "color": "linear-gradient(135deg, #1f2937, #4b5563)"
  },
  {
    "title": "FarmCast",
    "previews": [
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1780762557/exported_149626D9-DF31-4C93-9ADD-64FAA8F382E6_bezgda.jpg",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1780762557/exported_BA7DF24B-5331-4A90-BFD1-28182193126E_fdyubm.jpg",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1780762561/exported_BD6D14C2-4600-4771-9934-C7A1FD817714_flfgqj.jpg",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1780762560/exported_89198200-37CF-4824-B069-AF5194E81737_jthlj1.jpg"
    ],
    "description": "FarmCast turns raw weather data into decisions a farm can act on: irrigation windows, spray timing, frost risk, pest pressure and harvest conditions. I kept the WeatherAI credentials off the client with a server-side proxy, added edge caching on Vercel, and built a farm decision engine and AI insight panel on top. The app also handles city search, unit switching, skeleton loading, a 3-day forecast and a 24-hour strip.",
    "techStack": [
      "Next.js 16",
      "TypeScript",
      "CSS Modules",
      "Zod",
      "Axios",
      "Open-Meteo Geocoding API",
      "WeatherAI REST API",
      "Vercel"
    ],
    "features": [
      "Server-side WeatherAI proxy",
      "Edge caching on Vercel",
      "Farm decision engine",
      "AI insight panel",
      "City search with autocomplete",
      "3-day and 24-hour forecasts",
      "Celsius / Fahrenheit toggle"
    ],
    "liveUrl": "https://weather-ai-farmcast.vercel.app/",
    "githubUrl": "https://github.com/otegamike/weather-ai-farmcast",
    "color": "#a1d494"
  },
  {
    "title": "Shopperific",
    "previews": [
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773704290/shopperific-1_x65idc.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773704289/shopperific-6_ubexsn.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773704289/shopperific-5_frfuzv.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773704289/shopperific-4_be8cpr.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773704289/shopperific-03_zbd208.png"
    ],
    "description": "Shopperific is a full ecommerce platform built from scratch. I built the React and TypeScript frontend, the Node.js and Express API, and the MongoDB data layer, including debounced product search, cart and order flows, and aggregation pipelines for filtered product views and analytics. The result is a store that handles browsing, checkout and order management end to end.",
    "techStack": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "MongoDB Aggregation"
    ],
    "features": [
      "Debounced product search",
      "Cart and order flows",
      "MongoDB aggregation for filtered views",
      "Admin dashboard analytics",
      "Node.js and Express API"
    ],
    "liveUrl": "https://shopperific.netlify.app/",
    "githubUrl": "https://github.com/otegamike/shopperific",
    "color": "linear-gradient(135deg, hsl(120, 19%, 55%), hsl(120, 50%, 45%))"
  },
  {
    "title": "Noterrific",
    "previews": [
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773706141/Noterrific-1_zv84vj.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773706130/Noterrific-4_gjbjnq.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773706163/Noterrific-3_svn2lq.png"
    ],
    "description": "Noterrific started with a simple problem: capturing a note should not require opening an app. I added a Remote Post API with API key auth, so an Apple Shortcut can send text from an iPhone; with Back Tap, a double-tap copies the clipboard and saves it. Notes sync across devices in real time, and the app still supports categories, drag-and-drop and Framer Motion transitions.",
    "techStack": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Framer Motion"
    ],
    "features": [
      "Remote Post API with API key auth",
      "Apple Shortcuts and iPhone Back Tap",
      "Real-time cross-device sync",
      "Drag-and-drop notes",
      "Note categories",
      "Framer Motion transitions"
    ],
    "liveUrl": "https://noterrific.netlify.app/",
    "githubUrl": "https://github.com/otegamike/noterrific",
    "color": "linear-gradient(135deg, #10b981, #34d399)"
  },
  {
    "title": "Fintech Checkout",
    "previews": [
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1775389451/fintech-prototype-0_iesnlf.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1775389451/fintech-prototype-1_bde0ty.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1775389451/fintech-prototype-3_ax1fz3.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1775389450/fintech-prototype-2_scihep.png"
    ],
    "description": "Fintech Checkout is a desktop-first checkout prototype built to test trust and recovery in payment flows. It covers card, bank transfer and wallet payments, with loading states, card errors, 3D Secure, success and failure recovery. I used a two-column layout and small interaction details to keep the flow clear at each step.",
    "techStack": [
      "React",
      "TypeScript",
      "Vite",
      "CSS"
    ],
    "features": [
      "Card, bank transfer and wallet payments",
      "3D Secure flow",
      "Loading, error and recovery states",
      "Dynamic pricing and discounts",
      "Two-column desktop layout",
      "Trust and security indicators"
    ],
    "liveUrl": "https://finetech-prototype.vercel.app/",
    "githubUrl": "https://github.com/otegamike/finetech-prototype",
    "color": "linear-gradient(135deg, #1f2937, #4b5563)"
  },
  {
    "title": "Open Clipboard",
    "previews": [
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1775033315/Open-Clipboard-1_p0dech.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1775033308/Open-Clipboard-2_esebfp.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1775033307/Open-Clipboard-3_nilu1u.png"
    ],
    "description": "Open Clipboard is a shared clipboard for teams that need to pass text securely. I built password-protected clipboards, secure storage and real-time sync on a React, TypeScript, Node.js and MongoDB stack, with Framer Motion handling the transitions.",
    "techStack": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Framer Motion"
    ],
    "features": [
      "Password-protected clipboards",
      "Secure storage",
      "Real-time sync",
      "Unlimited clipboards",
      "Framer Motion transitions"
    ],
    "liveUrl": "https://open-clipboard.netlify.app/",
    "githubUrl": "https://github.com/otegamike/open-clipboard",
    "color": "linear-gradient(135deg, #10b981, #34d399)"
  },
  {
    "title": "Inkly",
    "previews": [
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773706893/inkly-1_ylejp9.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773706891/inkly-3_z3tssa.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773706887/inkly-2_ckac48.png",
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773706880/inkly-4_x4owxw.png"
    ],
    "description": "Inkly is a publishing platform with a reader-first layout. I built the React and TypeScript frontend, the Node.js and Express API, and MongoDB persistence for posts and content management. The focus was a reading experience without template clutter.",
    "techStack": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "features": [
      "Post publishing",
      "Content management",
      "Reader-first layout",
      "MongoDB persistence",
      "Node.js and Express API"
    ],
    "liveUrl": "https://inklyapp.netlify.app/",
    "githubUrl": "https://github.com/otegamike/inkly",
    "color": "linear-gradient(135deg, hsl(130, 34%, 55%), hsl(30, 90%, 45%))"
  },
  {
    "title": "Bento Gridy",
    "previews": [
      "https://res.cloudinary.com/dgaprn7ur/image/upload/v1773706753/bento-grid-01_qj1te8.png"
    ],
    "description": "Bento Gridy is an admin dashboard for shop and order management. I built a responsive CSS Grid layout with analytics, product statistics, order tracking and reusable components, backed by REST APIs for live data.",
    "techStack": [
      "React",
      "TypeScript",
      "CSS Grid",
      "REST APIs"
    ],
    "features": [
      "Analytics visualization",
      "Product statistics",
      "Order tracking",
      "Reusable components",
      "Responsive CSS Grid"
    ],
    "liveUrl": "https://bento-gridy.netlify.app/",
    "githubUrl": "https://github.com/otegamike/bento-grid",
    "color": "linear-gradient(135deg, #3b82f6, #06b6d4)"
  }
]
```
