# Ladang X Ticketing System - Design Guidelines

## Design Approach
**System-Based with E-commerce Patterns**: This ticketing application combines Material Design principles with e-commerce best practices from platforms like Ticketmaster and Booking.com. The focus is on clear transaction flows, trust indicators, and mobile-optimized interactions.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Brand Green: 142 100% 35% (buttons, success states, active elements)
- Brand Blue: 220 100% 50% (secondary actions, informational elements)
- Background: 0 0% 98% (light mode), 220 15% 12% (dark mode)
- Surface: 0 0% 100% (cards/panels light), 220 12% 18% (cards dark)

**Functional Colors:**
- Error Red: 0 85% 60%
- Warning Orange: 30 100% 55%
- Success: Use Brand Green
- Text Primary: 220 20% 15% (light), 0 0% 95% (dark)
- Text Secondary: 220 15% 45% (light), 220 10% 65% (dark)

### B. Typography
**Font Stack:** 
- Primary: 'Inter', system-ui, sans-serif (via Google Fonts CDN)
- Headings: 700 weight, tighter tracking (-0.02em)
- Body: 400 weight, comfortable line-height (1.6)
- Prices/Numbers: 600 weight for emphasis

**Hierarchy:**
- Hero/Page Titles: text-4xl md:text-5xl font-bold
- Section Headers: text-2xl md:text-3xl font-semibold
- Card Titles: text-xl font-semibold
- Body Text: text-base
- Secondary Info: text-sm text-secondary

### C. Layout System
**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: py-12 md:py-16
- Card gaps: gap-6
- Form spacing: space-y-4

**Container Strategy:**
- Max width: max-w-md (mobile-optimized ticketing flow)
- Centered: mx-auto
- Side padding: px-4 md:px-6

### D. Component Library

**Navigation:**
- Fixed top bar: Ladang X logo (left), language flags (right), green background
- Back button: Arrow icon + "Back" text, positioned top-left on subpages
- Cancel button: Text-only, positioned top-right, red text color

**Hero Section (Landing Page):**
- Video background placeholder with dark overlay (opacity-40)
- Centered content with park logo/branding
- Language selection grid: 3 circular flag buttons (UK, Malaysia, China)
- Primary CTA: Large green button "Buy Ticket Now" (w-full max-w-xs)
- Secondary link: "Frequently Asked Questions" in blue

**Ticket Cards:**
- White cards with rounded-lg borders
- Left: Ticket type icon and details (name, price in RM)
- Right: Quantity selector (- button, count, + button) with green controls
- Bottom: Running subtotal display

**Order Summary:**
- Itemized list with quantity × price calculations
- Divider line before tax/total section
- Tax row: 8% calculation in secondary text
- Total: Large bold text with green highlight
- Sticky bottom CTA button

**Payment Methods:**
- Large card buttons (not small icons)
- Credit/Debit Card: Card icon, full width, checkmark when selected
- DuitNow: QR code icon, full width
- Active state: green border + checkmark indicator

**Payment Screens:**
- Card Terminal: Large card graphic, input fields below
- QR Payment: Centered QR code (256x256px), countdown timer, amount display
- Countdown: Circular progress indicator with remaining seconds

**QR Ticket Display:**
- Large centered QR code (300x300px)
- Transaction ID prominently displayed
- Ticket breakdown in table format
- Important notices in yellow-background info boxes
- Download/Share buttons at bottom

**Success/Error States:**
- Large icon (checkmark/X) at top, colored appropriately
- Clear headline message
- Supporting text explanation
- Countdown redirect timer (circular progress)
- Action buttons: "Back to Home" / "Try Again"

**FAQ Accordion:**
- Question rows with chevron indicator
- Expand/collapse animation (200ms ease)
- Content padding when expanded
- Contact card: Phone/Email with icons, green background

### E. Interactive Elements

**Buttons:**
- Primary: Green background, white text, rounded-lg, py-3 px-6
- Secondary: Blue outline, blue text, same size
- On images: Blur backdrop (backdrop-blur-sm), semi-transparent background
- Disabled: Reduced opacity (0.5), no hover effects

**Forms:**
- Input fields: border-2, rounded-lg, p-3
- Focus state: Green ring (ring-2 ring-green-500)
- Label: text-sm font-medium mb-2
- Error state: Red border + error message below

**Cards:**
- Shadow: shadow-md hover:shadow-lg transition
- Border: border border-gray-200 (light mode)
- Rounded: rounded-xl
- Padding: p-6

### F. Animations
Use sparingly, focus on functional feedback:
- Page transitions: Slide in from right (300ms)
- Button press: Scale down to 0.98 (100ms)
- Accordion expand: Height + opacity (200ms)
- Loading states: Spinner rotation only
- Countdown timers: Smooth circular progress

## Images

**Hero Section:**
- Placement: Full-width background behind hero content
- Type: Park/zoo promotional video or scenic image
- Treatment: Dark overlay (bg-black/40) for text readability
- Aspect: 16:9 on desktop, full height on mobile

**Payment QR Codes:**
- Size: 256x256px or 300x300px centered
- Border: 2px white border with shadow
- Background: White container, centered on screen

**Success Icons:**
- Large checkmark graphic (150x150px)
- Color: Green for success, red for errors
- Placement: Top-center of confirmation screens

## Mobile-First Optimization
- Bottom-fixed action buttons on checkout screens
- Large touch targets (min 44x44px)
- Single-column layouts throughout
- Sticky headers for context retention
- Thumb-friendly quantity controls (large +/- buttons)