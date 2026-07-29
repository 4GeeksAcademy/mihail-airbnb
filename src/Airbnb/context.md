# Airbnb UI Clone Context

## Product Overview
This project recreates three core Airbnb views in a mobile-first Next.js application so a design studio can validate component architecture before building a custom design system. The implementation targets a 375px viewport first, then adapts at 768px and above.

## User and Goal
The user is a traveler searching for short-term rentals. Their goal is to quickly discover places, compare options, and open a specific room page to evaluate details and reserve a stay.

## Vision Prompting Specs from Reference Screenshots
Reference inputs are stored in reference/Annotate Image.pdf, reference/Annotate Image2.pdf, and reference/Annotate Image3.pdf.

### Home Page Spec
Components identified:
- TopNav: logo, search input, compact user menu button.
- CategoryFilter: horizontal, scrollable category pills with active state.
- ListingGrid: responsive card grid.
- ListingCard: image area, title, location, price per night, and rating.

Props and relationships:
- TopNav receives searchValue and onSearchChange.
- CategoryFilter receives categories, activeCategory, and onSelectCategory.
- ListingGrid receives listings and renders ListingCard repeatedly.
- ListingCard receives a single listing object.

### Catalog Page Spec
Components identified:
- TopNav reused from home.
- ResultsHeader with results count and sort dropdown.
- ListingGrid reusing ListingCard.
- MapPlaceholder panel.

Props and relationships:
- ResultsHeader receives count, sortOrder, and onChangeSort.
- ListingGrid receives sorted listings.
- Layout shifts from stacked (mobile) to two columns (desktop) where map sits to the right.

### Room Detail Page Spec
Components identified:
- Back link to catalog.
- PhotoGallery with active image and next/previous controls.
- ListingHeader with title, rating, reviews, and location.
- HostInfoRow with avatar placeholder and host metadata.
- AmenitiesGrid with icon-label style chips.
- BookingCard with nightly price, guest counter, and CTA.

Props and relationships:
- PhotoGallery receives photos array, activeIndex, onNext, onPrevious.
- ListingHeader and HostInfoRow receive room data.
- AmenitiesGrid receives amenities list.
- BookingCard receives pricePerNight and manages local guest counter state.

## Main Data Shapes
- Listing: id, title, location, category, pricePerNight, rating, imageHint, coordinates.
- Room: Listing plus reviewsCount, hostName, yearsHosting, amenities, photos.

## State and Effect Strategy
- Home view: useState for search text, active category, and visible cards. useEffect simulates asynchronous listing load.
- Catalog view: useState for sort order and sorted rendering.
- Room detail view: useEffect simulates room fetch by URL id; useState handles photo index and guest counter.
