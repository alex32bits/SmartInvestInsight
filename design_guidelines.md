# SmartInvest - Design Guidelines

## Design Approach
**System-Based with Fintech References**  
Material Design 3 foundation, drawing inspiration from modern financial platforms (Robinhood, Yahoo Finance, Trading View) to balance professionalism with approachability. The design prioritizes data clarity, trust, and efficient decision-making over visual flair.

## Core Design Principles
1. **Data-First Hierarchy**: Financial metrics and scores take visual priority
2. **Explainability Through Design**: Visual cues reveal the "why" behind recommendations
3. **Scanning Efficiency**: Users should quickly parse multiple stocks and metrics
4. **Trust Through Consistency**: Predictable patterns for reliable analysis

## Color Palette

**Light Mode:**
- Background: 0 0% 98% (near-white)
- Surface: 0 0% 100% (white cards)
- Primary: 220 90% 56% (trustworthy blue)
- Success: 142 76% 36% (positive/bullish indicators)
- Danger: 0 84% 60% (negative/bearish indicators)
- Text Primary: 220 15% 20%
- Text Secondary: 220 10% 50%

**Dark Mode:**
- Background: 220 15% 12%
- Surface: 220 15% 16% (elevated cards)
- Primary: 220 90% 65%
- Success: 142 76% 45%
- Danger: 0 84% 65%
- Text Primary: 220 10% 95%
- Text Secondary: 220 10% 70%

**Chart Colors:**
- Bullish: 142 76% 36%
- Bearish: 0 84% 60%
- Neutral: 220 10% 50%
- Volume: 220 90% 56% with 40% opacity

## Typography
**Fonts:**
- Primary: 'Inter' (via Google Fonts) - exceptional readability for data
- Monospace: 'JetBrains Mono' - for financial figures, stock tickers

**Scale:**
- Hero/Page Title: text-3xl font-bold (stock name)
- Section Headers: text-xl font-semibold
- Metric Labels: text-sm font-medium uppercase tracking-wide
- Data Values: text-2xl font-semibold (monospace)
- Body Text: text-base
- Small Details: text-xs text-secondary

## Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm  
**Grid System:** 12-column responsive grid with 4-6 gap

**Dashboard Structure:**
- Top Navigation: Fixed header with search and watchlist access
- Main Content: max-w-7xl centered container
- Stock Cards: Grid layout (grid-cols-1 md:grid-cols-2 xl:grid-cols-3)
- Detail View: Two-column (chart + metrics) on desktop, stacked on mobile

## Component Library

### Stock Analysis Card
- Clean white/dark surface with subtle border
- Top section: Ticker symbol (large, bold) + current price + % change with color coding
- Investment Score: Large circular progress indicator (0-100) with color gradient (red→yellow→green)
- Explainability Section: Pills/badges showing key factors (e.g., "Strong ROE 24%", "Low P/E 12.5", "Positive Momentum ↑")
- Fundamentals Grid: 2×2 compact metrics display (P/E, Market Cap, Debt/Equity, ROE)
- Mini Chart: Sparkline showing 1-month trend
- Action Buttons: "Add to Watchlist" + "View Details"

### Investment Score Visualization
- Circular/radial progress with score number centered
- Color gradient based on score: 0-40 (danger), 41-70 (warning 45 82% 51%), 71-100 (success)
- Subtle glow effect on high scores

### Charts Component
- Primary: Candlestick/Line chart with technical indicators overlay
- Volume bars below price chart
- Time range selector (1D, 1W, 1M, 3M, 1Y, 5Y)
- Indicator toggles (MA50, MA200, RSI, Volume)
- Tooltips on hover showing OHLC data
- Library: Chart.js or Recharts

### Fundamentals Dashboard
- Table layout with alternating row backgrounds
- Metric name + value + trend indicator (↑↓→)
- Color coding for good/bad values contextually
- Comparison to sector average (subtle secondary text)

### Watchlist Panel
- Compact list view with mini charts
- Quick-glance metrics (price, % change, score)
- Drag-to-reorder functionality
- Remove button on hover
- Empty state with illustration and CTA

### Search & Autocomplete
- Prominent top-bar placement
- Dropdown shows: ticker + company name + current price
- Recent searches history
- Trending stocks suggestion

### Recommendation Dashboard
- Hero section: Top 3 stocks in larger cards with detailed scores
- Ranked list below with smaller cards (positions 4-10)
- Filter/sort controls (by score, sector, market cap)
- "Why recommended" expandable explanations

## Navigation
- Fixed top header with logo, search bar, watchlist icon, theme toggle
- Secondary tab navigation for Dashboard / Analysis / Watchlist / Settings
- Breadcrumb on detail pages (Dashboard > Technology > AAPL)

## Data Visualization Patterns
- Use consistent color coding: green (positive), red (negative), blue (neutral/info)
- Percentage changes always with +/- prefix and directional arrow
- Large numbers formatted with abbreviations (1.2M, 45.3B)
- Hover states reveal detailed tooltips
- Loading skeletons for async data

## Animations
**Minimal and Purposeful:**
- Score number count-up animation on card load (0.8s ease-out)
- Chart line drawing animation on first render
- Smooth transitions on theme toggle (0.3s)
- Subtle hover elevation on cards (transform: translateY(-2px))

## Accessibility
- WCAG AA compliant contrast ratios
- Keyboard navigation for all interactions
- Screen reader labels for charts and scores
- Focus indicators on interactive elements
- Color is never the only indicator (icons + text with colors)

## Responsive Behavior
- Mobile: Single column stack, collapsible metric sections
- Tablet: 2-column grid for stock cards
- Desktop: 3-column grid, side-by-side chart + metrics
- Charts adapt to container width, maintain readability