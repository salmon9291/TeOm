# Design Guidelines: Simple Search Engine

## Design Approach
**System Selected**: Material Design principles with Google Search inspiration
**Rationale**: Search engines require immediate utility, clear information hierarchy, and zero distraction. Following proven search interface patterns ensures users can focus on finding information efficiently.

## Core Design Elements

### Typography
- **Primary Font**: 'Inter' or 'Roboto' via Google Fonts CDN
- **Hierarchy**:
  - Search box: 16px regular weight
  - Result titles: 20px medium weight, clickable links
  - Result URLs: 14px regular, subdued
  - Result descriptions: 14px regular, natural line height
  - Pagination: 14px medium weight

### Layout System
**Spacing**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Consistent vertical rhythm with py-8 to py-20 for major sections
- Search box container: max-w-2xl centered
- Results container: max-w-3xl centered
- Compact mobile spacing (p-4, py-6)

### Component Library

**Search Interface**:
- Clean, centered search box with rounded-lg border
- Search icon positioned inside left of input
- Primary action button (Search/magnifying glass) on right
- Generous padding (p-4) for touch targets
- Auto-focus on page load
- Subtle shadow on focus state

**Results Display**:
- Each result card with py-6 spacing between items
- Title as primary clickable element
- URL displayed above title in smaller, muted text
- Two-line description with ellipsis overflow
- Divider lines between results (border-t)
- "No results" state with helpful message

**Navigation Components**:
- Top bar with logo/brand name (left aligned, text-lg font-semibold)
- Pagination at bottom: Previous/Next buttons with page numbers
- Disabled state for inactive pagination buttons
- Results count indicator ("About X results")

**Loading State**:
- Centered spinner/loading indicator
- Skeleton screens for result cards (3-4 placeholder cards)
- Smooth transition when results appear

**Layout Structure**:
1. Header (py-4): Logo + search box (when on results page)
2. Main search page: Vertically centered search box with logo above
3. Results page: Top-aligned search box + results list + pagination
4. Footer (py-8): Minimal links (About, Privacy, Terms)

### Responsive Behavior
- Mobile: Single column, full-width search box with px-4 margins
- Tablet/Desktop: Centered layout with max-width containers
- Search box maintains consistent height across breakpoints
- Results stack naturally with comfortable reading width

### Interactive Elements
- Input focus: Subtle border emphasis
- Result title hover: Underline decoration
- Button states: Slight scale and opacity changes
- Smooth transitions (100-200ms) for all interactions

### Images
**No Hero Image Required**: The search interface itself is the focal point. Consider:
- Optional: Small logo/brand mark above search box on main page
- Clean, minimal background (solid or very subtle gradient)
- No decorative imagery that would distract from search functionality

### Accessibility
- High contrast text for readability
- Clear focus indicators on all interactive elements
- Semantic HTML for screen readers
- Keyboard navigation for results and pagination
- ARIA labels for search input and buttons

## Key Design Principles
1. **Immediate Clarity**: User sees search box within 0.5 seconds
2. **Zero Friction**: Single input, single action to search
3. **Scannable Results**: Clear visual hierarchy for rapid scanning
4. **Consistent Spacing**: Predictable layout reduces cognitive load
5. **Performance First**: No animations beyond subtle transitions

This design prioritizes speed, clarity, and usability above visual flair—exactly what a search engine demands.