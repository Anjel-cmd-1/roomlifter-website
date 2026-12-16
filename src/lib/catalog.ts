export interface FeatureItem {
  slug: string;
  title: string;
  category: "HOTEL OPERATIONS" | "FOOD & DINING" | "GROWTH & REVENUE";
  shortDesc: string;
  overview: string;
  capabilities: string[];
  workflow: { step: string; detail: string }[];
  benefits: string[];
  relatedSlugs: string[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  tagline: string;
  challenges: string[];
  howWeHelp: string;
  recommendedModules: string[];
  benefits: string[];
}

export const FEATURES_DATA: FeatureItem[] = [
  {
    slug: "front-desk-grid",
    title: "Front Desk & Grid",
    category: "HOTEL OPERATIONS",
    shortDesc: "Visual room tape chart, rapid check-ins, and unified guest folio management.",
    overview:
      "Replace disconnected spreadsheets and paper logs with a real-time interactive room grid. Front desk teams can inspect room availability, drag-and-drop room assignments, split guest folios, and manage walk-ins from one screen.",
    capabilities: [
      "Interactive multi-day room status and reservation grid",
      "Single-screen check-in, check-out, room moves, and stay extensions",
      "Itemized guest folios with room, dining, and incidental charges",
      "Role-based front desk permissions and shift handover logs",
    ],
    workflow: [
      { step: "1. Reservation Intake", detail: "Direct bookings and desk reservations populate the grid automatically." },
      { step: "2. Express Check-In", detail: "Verify guest details, assign clean rooms, and open the active folio." },
      { step: "3. In-Stay Folio Sync", detail: "Restaurant and room-service charges post directly to the guest bill." },
      { step: "4. Clean Checkout", detail: "Settle balances, generate tax-compliant invoices, and trigger housekeeping." },
    ],
    benefits: [
      "Eliminate double bookings and manual room-chart errors",
      "Shorten lobby queue times during peak arrival and departure hours",
      "Maintain complete audit visibility over rate overrides and adjustments",
    ],
    relatedSlugs: ["housekeeping", "night-audit-reports", "direct-booking-engine"],
  },
  {
    slug: "housekeeping",
    title: "Housekeeping",
    category: "HOTEL OPERATIONS",
    shortDesc: "Real-time room readiness tracking, attendant task routing, and inspection logs.",
    overview:
      "Keep front desk and housekeeping synchronized without walkie-talkies or printed clipboards. Attendants view assigned rooms on mobile devices and update cleaning status the moment a room is ready for check-in.",
    capabilities: [
      "Live room status board (Dirty, Cleaning in Progress, Inspected, Clean, Out of Order)",
      "Automated room assignment balanced across housekeeping staff",
      "Maintenance issue reporting directly from room inspections",
      "Instant front desk notification when priority arrival rooms are cleared",
    ],
    workflow: [
      { step: "1. Checkout Trigger", detail: "Guest departure automatically flags the room for turnover cleaning." },
      { step: "2. Attendant Dispatch", detail: "Supervisors assign floor tasks and priority early-arrival rooms." },
      { step: "3. Status Update", detail: "Staff mark tasks complete and log linen or maintenance notes." },
      { step: "4. Front Desk Release", detail: "Inspected rooms immediately show ready on the Front Desk Grid." },
    ],
    benefits: [
      "Faster room turnaround between check-out and check-in",
      "Clear accountability across attendants and floor supervisors",
      "Zero miscommunication on out-of-order or maintenance rooms",
    ],
    relatedSlugs: ["front-desk-grid", "night-audit-reports", "multi-property-crs"],
  },
  {
    slug: "night-audit-reports",
    title: "Night Audit & Reports",
    category: "HOTEL OPERATIONS",
    shortDesc: "Structured end-of-day closure, revenue reconciliation, and management reporting.",
    overview:
      "Close every operational day with confidence. RoomLifter verifies unclosed folios, posts daily room and tax charges, reconciles payment modes, and compiles management reports for owners and accountants.",
    capabilities: [
      "Guided daily night-audit checklist preventing unclosed departures",
      "Automated room tariff and tax posting across active stays",
      "Daily occupancy, ADR, RevPAR, and outlet revenue summaries",
      "Exportable ledger, tax, and payment-mode settlement reports",
    ],
    workflow: [
      { step: "1. Pre-Audit Verification", detail: "Identify pending arrivals, due-outs, and open POS checks." },
      { step: "2. Automated Posting", detail: "Post daily room charges and applicable taxes across occupied rooms." },
      { step: "3. Settlement Reconciliation", detail: "Match cash, card, and bank transfers against shift totals." },
      { step: "4. Management Snapshot", detail: "Lock the business date and publish daily performance reports." },
    ],
    benefits: [
      "Reduce night audit closing time from hours to minutes",
      "Ensure clean, consistent financial records for accounting teams",
      "Give property owners daily visibility into revenue and occupancy",
    ],
    relatedSlugs: ["front-desk-grid", "native-foodpos", "multi-property-crs"],
  },
  {
    slug: "multi-property-crs",
    title: "Multi-Property CRS",
    category: "HOTEL OPERATIONS",
    shortDesc: "Centralized inventory, rate governance, and group-wide visibility across properties.",
    overview:
      "Operate multiple hotels, resorts, or villa clusters from a unified central reservation system. Corporate managers monitor occupancy across branches and enforce consistent rate structures without logging into separate accounts.",
    capabilities: [
      "Single-login portfolio switcher across all group properties",
      "Centralized room category, seasonal rate, and availability oversight",
      "Cross-property reservation desk for group bookings and transfers",
      "Consolidated multi-branch occupancy and revenue comparison reports",
    ],
    workflow: [
      { step: "1. Central Configuration", detail: "Define standardized rate plans and user access policies." },
      { step: "2. Live Portfolio Monitoring", detail: "Track real-time occupancy and pickup across every location." },
      { step: "3. Central Reservation Handling", detail: "Book guests into any branch from a central reservations desk." },
      { step: "4. Group Reporting", detail: "Compare property-by-property revenue and operational KPIs." },
    ],
    benefits: [
      "Eliminate data silos between regional properties and head office",
      "Standardize operational workflows across expanding hotel groups",
      "Make faster portfolio pricing decisions using consolidated metrics",
    ],
    relatedSlugs: ["front-desk-grid", "night-audit-reports", "direct-booking-engine"],
  },
  {
    slug: "native-foodpos",
    title: "Native FoodPOS",
    category: "FOOD & DINING",
    shortDesc: "Hospitality-built restaurant and outlet POS with direct room folio posting.",
    overview:
      "Designed specifically for hotel restaurants, cafes, bars, and poolside outlets. Native FoodPOS connects directly to your hotel guest directory so servers can verify resident guests and post bills straight to room folios.",
    capabilities: [
      "Table layout management, split bills, and course-wise ordering",
      "Instant resident guest lookup and verified room-folio posting",
      "Support for walk-in diners, resident guests, and outlet-specific menus",
      "Unified daily settlement combined with hotel Night Audit",
    ],
    workflow: [
      { step: "1. Table or Guest Selection", detail: "Open a dining table or verify an in-house guest room number." },
      { step: "2. Order Capture", detail: "Select menu items, modifiers, and kitchen preparation notes." },
      { step: "3. Kitchen Dispatch", detail: "Orders route automatically to Multi-Kitchen KOT stations." },
      { step: "4. Folio or Direct Settlement", detail: "Close via cash/card or transfer directly to the room folio." },
    ],
    benefits: [
      "Eliminate manual room-charge vouchers and lost restaurant slips",
      "Prevent unposted F&B charges at guest checkout",
      "Consolidate hotel and dining revenue in one financial system",
    ],
    relatedSlugs: ["multi-kitchen-kot", "in-room-qr-dining", "recipe-inventory"],
  },
  {
    slug: "multi-kitchen-kot",
    title: "Multi-Kitchen KOT",
    category: "FOOD & DINING",
    shortDesc: "Automated station routing for Kitchen Order Tickets across prep counters.",
    overview:
      "Route every order item to the right preparation station automatically. Beverages go to the bar, main courses to the hot kitchen, and desserts to pastry—eliminating manual ticket sorting and kitchen bottlenecks.",
    capabilities: [
      "Category-based routing to multiple kitchen and bar stations",
      "Clear ticket timestamps, table/room identifiers, and modifier alerts",
      "Order modification and void tracking with audit trail",
      "Status updates from preparation to service pickup",
    ],
    workflow: [
      { step: "1. Order Submission", detail: "POS or QR order triggers instant KOT generation." },
      { step: "2. Station Splitting", detail: "Items split automatically by configured kitchen department." },
      { step: "3. Preparation Tracking", detail: "Chefs prepare items in sequence with clear priority visibility." },
      { step: "4. Service Completion", detail: "Completed tickets notify service staff for prompt delivery." },
    ],
    benefits: [
      "Reduce order preparation delays and missed modifiers",
      "Keep multi-outlet kitchens organized during peak meal periods",
      "Maintain full visibility into voided or modified kitchen orders",
    ],
    relatedSlugs: ["native-foodpos", "in-room-qr-dining", "recipe-inventory"],
  },
  {
    slug: "in-room-qr-dining",
    title: "In-Room Dining",
    category: "FOOD & DINING",
    shortDesc: "Contactless digital room-service and table ordering tied to room numbers.",
    overview:
      "Let guests browse digital menus and place room-service or poolside orders from their smartphones using room-specific QR codes—flowing directly into Native FoodPOS and Multi-Kitchen KOT.",
    capabilities: [
      "Unique QR codes mapped to specific guest rooms or dining tables",
      "Live menu availability synced with POS item status",
      "Direct order injection into kitchen KOT workflows without re-typing",
      "Seamless charge routing to the guest room folio",
    ],
    workflow: [
      { step: "1. QR Scan", detail: "Guest scans the in-room dining placard with no app download required." },
      { step: "2. Menu Selection", detail: "Guest browses live dishes, dietary tags, and pricing." },
      { step: "3. Kitchen & POS Sync", detail: "Order appears immediately in FoodPOS and routes to KOT." },
      { step: "4. Room Delivery & Billing", detail: "Staff deliver the order and post the charge to the room bill." },
    ],
    benefits: [
      "Capture more in-room dining orders without overloading phone lines",
      "Eliminate order transcription errors from phone calls",
      "Update menu items and pricing instantly without reprinting tent cards",
    ],
    relatedSlugs: ["native-foodpos", "multi-kitchen-kot", "front-desk-grid"],
  },
  {
    slug: "recipe-inventory",
    title: "Recipe & Inventory",
    category: "FOOD & DINING",
    shortDesc: "Ingredient-level recipe costing, stock deductions, and par-level alerts.",
    overview:
      "Control food and beverage margins by linking menu items to underlying ingredient recipes. Every POS sale automatically deducts stock quantities so managers spot variance, wastage, and reorder needs early.",
    capabilities: [
      "Standardized recipe bills of materials with portion costing",
      "Automatic ingredient stock deduction upon FoodPOS billing",
      "Purchase entries, supplier tracking, and store-to-kitchen transfers",
      "Low-stock par alerts and consumption variance reports",
    ],
    workflow: [
      { step: "1. Recipe Mapping", detail: "Define ingredient quantities for each menu dish and beverage." },
      { step: "2. Stock Intake", detail: "Record vendor deliveries and opening store balances." },
      { step: "3. Automated Deduction", detail: "POS sales deduct exact recipe quantities in real time." },
      { step: "4. Variance Audit", detail: "Compare theoretical consumption against physical stock counts." },
    ],
    benefits: [
      "Protect F&B profit margins with accurate plate-cost visibility",
      "Prevent stockouts of high-demand ingredients during busy weekends",
      "Identify pilferage, over-portioning, and kitchen waste early",
    ],
    relatedSlugs: ["native-foodpos", "multi-kitchen-kot", "night-audit-reports"],
  },
  {
    slug: "direct-booking-engine",
    title: "Direct Booking Engine",
    category: "GROWTH & REVENUE",
    shortDesc: "Commission-free website reservation engine synced with live room inventory.",
    overview:
      "Convert website visitors into direct guests without paying third-party commission fees. The RoomLifter Direct Booking Engine reflects real-time room availability and rates from your Front Desk Grid.",
    capabilities: [
      "Mobile-responsive booking widget integrated with your hotel website",
      "Real-time room availability, rate plans, and promotional codes",
      "Instant reservation confirmation synced directly to Front Desk Grid",
      "Support for corporate codes, packages, and multi-room bookings",
    ],
    workflow: [
      { step: "1. Date & Room Search", detail: "Guests check live availability and compare room categories." },
      { step: "2. Rate & Add-on Selection", detail: "Guests apply promo codes and select meal plans or packages." },
      { step: "3. Instant Confirmation", detail: "Booking details and confirmation emails generate automatically." },
      { step: "4. Live Grid Allocation", detail: "Inventory updates immediately across your front desk." },
    ],
    benefits: [
      "Grow direct revenue while reducing reliance on high-commission channels",
      "Eliminate manual entry of website reservation emails",
      "Own the guest relationship from initial search to post-stay follow-up",
    ],
    relatedSlugs: ["front-desk-grid", "multi-property-crs", "night-audit-reports"],
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    slug: "small-hotels",
    title: "Small Hotels",
    tagline: "Streamline lean front-desk and housekeeping teams without enterprise complexity.",
    challenges: [
      "Staff wearing multiple hats across reception, reservations, and billing",
      "Manual room charts causing overbookings during peak weekends",
      "Difficulty tracking daily cash and card settlements accurately",
    ],
    howWeHelp:
      "RoomLifter gives small hotels an intuitive visual Front Desk Grid, mobile Housekeeping status updates, and one-click Night Audit reports that new staff can master quickly.",
    recommendedModules: ["Front Desk & Grid", "Housekeeping", "Night Audit & Reports", "Direct Booking Engine"],
    benefits: [
      "Save hours of daily administrative work for lean teams",
      "Capture commission-free direct reservations from your website",
      "Maintain accurate daily revenue and tax records effortlessly",
    ],
  },
  {
    slug: "resorts",
    title: "Resorts",
    tagline: "Coordinate sprawling room inventories, multiple dining outlets, and in-room service.",
    challenges: [
      "Disconnect between resort restaurants, bars, poolside service, and front desk folios",
      "Delayed room turnover across large grounds and villa blocks",
      "Complex guest bills spanning multi-night stays and dining outlets",
    ],
    howWeHelp:
      "RoomLifter unifies resort lodging with Native FoodPOS, Multi-Kitchen KOT, and In-Room Dining so every outlet charge posts cleanly to the guest folio.",
    recommendedModules: [
      "Front Desk & Grid",
      "Housekeeping",
      "Native FoodPOS",
      "Multi-Kitchen KOT",
      "In-Room Dining",
      "Recipe & Inventory",
    ],
    benefits: [
      "Zero lost F&B charges across resort dining outlets",
      "Faster room readiness across expansive property layouts",
      "Complete ingredient and recipe cost control across kitchens",
    ],
  },
  {
    slug: "boutique-hotels",
    title: "Boutique Hotels",
    tagline: "Deliver attentive, personalized hospitality backed by seamless behind-the-scenes automation.",
    challenges: [
      "Managing unique room categories and bespoke guest preferences",
      "Balancing high-touch guest service with strict cost and margin control",
      "Driving direct brand bookings instead of paying high OTA commissions",
    ],
    howWeHelp:
      "RoomLifter equips boutique properties with a branded Direct Booking Engine, visual room allocation, and integrated dining tools so teams stay focused on guest experience.",
    recommendedModules: [
      "Front Desk & Grid",
      "Housekeeping",
      "Native FoodPOS",
      "In-Room Dining",
      "Direct Booking Engine",
    ],
    benefits: [
      "Present a cohesive, modern digital experience from booking to room dining",
      "Equip front desk staff with instant guest folio and stay context",
      "Protect margins across both rooms and curated dining outlets",
    ],
  },
  {
    slug: "hotel-chains",
    title: "Hotel Chains",
    tagline: "Standardize operations and gain real-time portfolio visibility across every property.",
    challenges: [
      "Fragmented reporting across separate property-level software systems",
      "Inconsistent rate governance and operational SOPs across branches",
      "Slow manual consolidation of group occupancy and financial performance",
    ],
    howWeHelp:
      "With Multi-Property CRS and standardized Night Audit reporting, hotel groups manage rates, central reservations, and branch KPIs from a single executive view.",
    recommendedModules: [
      "Multi-Property CRS",
      "Front Desk & Grid",
      "Housekeeping",
      "Night Audit & Reports",
      "Recipe & Inventory",
      "Direct Booking Engine",
    ],
    benefits: [
      "Single-login visibility across every property in your portfolio",
      "Consistent audit, tax, and inventory controls group-wide",
      "Faster onboarding when adding new properties to the chain",
    ],
  },
  {
    slug: "guesthouses-bnb",
    title: "Guesthouses & B&B",
    tagline: "Simple, reliable property management tailored for owner-operators and intimate stays.",
    challenges: [
      "Managing reservations from notebooks or scattered spreadsheets",
      "Tracking breakfast, meal add-ons, and late checkouts cleanly",
      "Limited time for complex accounting at the end of each day",
    ],
    howWeHelp:
      "RoomLifter provides a clean reservation calendar, straightforward guest invoicing, and a Direct Booking Engine that helps independent hosts grow repeat stays.",
    recommendedModules: ["Front Desk & Grid", "Housekeeping", "Night Audit & Reports", "Direct Booking Engine"],
    benefits: [
      "Manage bookings and room availability from anywhere",
      "Generate clean, itemized guest receipts in seconds",
      "Reduce third-party booking commissions with direct web reservations",
    ],
  },
  {
    slug: "motels-lodges",
    title: "Motels & Lodges",
    tagline: "High-speed check-in, rapid room turnover, and straightforward shift accounting.",
    challenges: [
      "High daily arrival and departure volume requiring fast desk workflows",
      "Immediate visibility into which rooms are clean for walk-in travelers",
      "Strict shift-by-shift cash and card reconciliation",
    ],
    howWeHelp:
      "RoomLifter accelerates front desk check-ins and links housekeeping status directly to the room grid so staff know immediately which units are ready to sell.",
    recommendedModules: ["Front Desk & Grid", "Housekeeping", "Night Audit & Reports"],
    benefits: [
      "Check in walk-in and transit guests in under a minute",
      "Maximize same-day room turns with live housekeeping sync",
      "Close every front-desk shift with clear payment reconciliation",
    ],
  },
  {
    slug: "vacation-rentals",
    title: "Vacation Rentals",
    tagline: "Centralized calendar control, housekeeping coordination, and direct web bookings.",
    challenges: [
      "Coordinating cleaning schedules across dispersed apartments or cottages",
      "Preventing calendar overlaps across direct inquiries and web bookings",
      "Tracking security deposits, stay extensions, and itemized folios",
    ],
    howWeHelp:
      "RoomLifter organizes multi-unit vacation rental portfolios on one unified grid with automated housekeeping task dispatch and a commission-free Direct Booking Engine.",
    recommendedModules: ["Front Desk & Grid", "Housekeeping", "Multi-Property CRS", "Direct Booking Engine"],
    benefits: [
      "Keep cleaning teams aligned across scattered units and check-out dates",
      "Capture direct repeat bookings without marketplace service fees",
      "Maintain clean unit-level revenue and occupancy tracking",
    ],
  },
  {
    slug: "hostels-dorms",
    title: "Hostels & Dorms",
    tagline: "Manage high-turnover stays, social cafe outlets, and streamlined desk operations.",
    challenges: [
      "Frequent daily arrivals, departures, and stay extensions",
      "Connecting hostel cafe or bar tabs with resident guest accounts",
      "Coordinating rapid housekeeping turnovers on tight schedules",
    ],
    howWeHelp:
      "RoomLifter pairs fast Front Desk Grid operations and mobile Housekeeping tracking with Native FoodPOS so common-area dining and stays run on one platform.",
    recommendedModules: ["Front Desk & Grid", "Housekeeping", "Native FoodPOS", "Direct Booking Engine"],
    benefits: [
      "Speed up check-in queues during peak travel hours",
      "Track cafe and bar sales alongside accommodation revenue",
      "Drive direct youth and group bookings through your own website",
    ],
  },
  {
    slug: "villas-farmhouses",
    title: "Villas & Farmhouses",
    tagline: "Manage private retreats, bespoke dining requests, and multi-unit estate calendars.",
    challenges: [
      "Coordinating private kitchen orders and custom dining for retreat guests",
      "Managing full-property buyouts alongside individual villa bookings",
      "Maintaining visibility for off-site owners and estate managers",
    ],
    howWeHelp:
      "RoomLifter brings structured reservation management, In-Room Dining, and owner-ready Night Audit reporting to luxury villas and countryside farmhouses.",
    recommendedModules: [
      "Front Desk & Grid",
      "Housekeeping",
      "In-Room Dining",
      "Night Audit & Reports",
      "Direct Booking Engine",
    ],
    benefits: [
      "Give estate owners clear daily occupancy and revenue visibility",
      "Streamline custom meal orders between guests and kitchen staff",
      "Showcase private villas with a direct, commission-free booking flow",
    ],
  },
];
