# Design Guidelines for "now trip" - AI 장소 추천 서비스

## Design Approach

**Reference-Based Approach**: Drawing inspiration from AllStays.com's clean, data-rich interface while modernizing for a mobile-first AI recommendation experience. The design balances functional clarity with emotional engagement through mood-based interactions.

## Core Design Principles

1. **Mobile-First Data Clarity**: Information density without clutter, following AllStays' approach to presenting comprehensive data accessibly
2. **Emotional Design**: Mood-based interface elements that reflect user's current state (battery slider colors, emoji selections)
3. **Trust & Transparency**: Display confidence scores, ratings, and real user data prominently
4. **Progressive Disclosure**: Guide users through 2-step input process without overwhelming

---

## Typography

### Font Families
- **Primary**: Inter or Pretendard (excellent Korean support)
- **Accent**: DM Sans for stats/numbers
- **Body**: 16px base for readability on mobile

### Hierarchy
- **Hero Headlines**: 48px (mobile) / 72px (desktop), bold weight
- **Section Headers**: 32px (mobile) / 48px (desktop), semibold
- **Card Titles**: 20px, semibold
- **Body Text**: 16px, regular (450 weight)
- **Metadata/Labels**: 14px, medium (500 weight)
- **Stats/Numbers**: 40px, bold for impact

---

## Layout System

### Spacing Units
Use Tailwind spacing: **4, 8, 12, 16, 24, 32** units consistently
- Component padding: p-4 (mobile), p-8 (desktop)
- Section vertical spacing: py-12 (mobile), py-20 (desktop)
- Card spacing: gap-4 (mobile), gap-6 (desktop)
- Grid gaps: gap-4 for cards, gap-8 for sections

### Grid Structure
- **Mobile**: Single column, full-width cards
- **Tablet (md)**: 2-column grid for cards
- **Desktop (lg+)**: 3-column grid for recommendation cards
- **Container max-width**: max-w-7xl with px-4 horizontal padding

---

## Component Library

### 1. Splash Screen (3-second auto-transition)
- Full viewport height centered layout
- App logo/icon with scale-in animation
- Tagline: "지금 시작하는 여행의 즐거움" fade-in
- Subtle pulse animation on logo

### 2. Landing Page (Hero-focused)
**Hero Section** (80vh):
- Large centered headline: "지금 뭐하고 싶으신가요?"
- Subtitle: "당신의 체력과 기분으로 완벽한 장소를 추천해드립니다"
- Primary CTA: "시작하기" (large, prominent)
- Secondary actions: "예약확인" link style button
- Background: Subtle gradient or minimal pattern, no distracting images

**Trust Indicators Section**:
- 4-column grid (2x2 on mobile) showcasing:
  - Community size badge ("1M+ 사용자")
  - Review count
  - Database size ("8개 카테고리, 무한한 추천")
  - Accuracy indicator
- Use icon + number + label format matching AllStays stats style

**How It Works Section**:
- 3-step visual walkthrough (horizontal scroll on mobile):
  1. 체력과 기분 입력
  2. AI 맞춤 분석
  3. 완벽한 장소 추천
- Each step: large emoji/icon, title, 2-line description

**Features Grid**:
- 2x2 grid (stacks to 1 column mobile)
- Cards with: icon, title, short description
- Features: GPS 자동 위치, 실시간 날씨, AI 분석, 유사 장소 추천

### 3. Input Form (2-Step Process)

**Step Indicator**: Visual progress bar at top (Step 1/2)

**Step 1: 기본 정보**

**Battery Slider (체력)**:
- Full-width horizontal slider
- Large touch target (min 44px height)
- Dynamic battery icon that fills based on value
- Color gradient: red (10-30%) → yellow (40-70%) → green (80-100%)
- Large percentage display above slider
- Label below: "현재 체력 상태"

**Mood Selection** (8 options):
- 2x4 grid (2 columns on mobile, 4 on desktop)
- Each option: large emoji (48px) + Korean label
- Selected state: prominent border, subtle background fill
- Single selection enforcement
- Options: 활기참, 설렘, 차분함, 스트레스 해소, 힐링, 탐험, 무료함, 피로함

**Step 2: 세부 설정**

**Category Multi-Select**:
- Horizontal scrollable chips on mobile, wrapped grid on desktop
- 6 categories: 전체, 레저, 관광지, 카페, 식당, 공연
- "전체" selection clears others, visual feedback
- Pill-shaped buttons with icons

**Interest Tags** (4 groups):
- Collapsible accordion sections by group
- Tags as small pills with # prefix
- Multi-select with visual counter
- Groups: 먹고 마시기, 볼거리 & 즐길거리, 문화 & 체험, 테마

**Current Situation Display** (auto-detected):
- Card showing: 
  - 📍 Current location (truncated address)
  - 🌤️ Weather condition + temperature
  - 🕐 Current time
- Refresh button to update

**Action Buttons**:
- Back button (Step 2 only): ghost style, top-left
- Next/Submit button: full-width, large, bottom sticky on mobile

### 4. Loading State
- Full-screen overlay with blur backdrop
- Animated pulsing icon
- Text: "AI가 완벽한 장소를 찾고 있어요..."
- Progress indicator or animated dots

### 5. Recommendation Cards (3-column grid)

**Card Structure**:
- Image: 16:9 aspect ratio, top-aligned
- Category badge: overlay on image, top-left
- Indoor/Outdoor icon: top-right
- Card body padding: p-4
- Title: 20px semibold, 2-line truncate
- Rating stars + count: 14px
- Distance indicator: "현재 위치에서 2.3km"
- Price level: $$ symbols
- Confidence score: "AI 신뢰도 92%" with progress bar
- Primary CTA: "예약하기" button
- Secondary action: "유사 장소 보기" text link

**Swipe Interaction**:
- Left swipe reveals delete icon
- Card scales down slightly during swipe
- Removed cards fade out with animation

### 6. Map View Toggle
- Floating tab switcher: "카드뷰 | 지도뷰"
- Map markers: color-coded by category
- Selected marker: enlarged with popup
- Bottom sheet with mini-card on selection

### 7. Navigation
- Fixed header on scroll with blur backdrop
- Logo left, hamburger menu right
- Menu items: 홈, 예약확인, 관리자 (admin only)
- Theme toggle icon in header

### 8. Footer
- Logo + tagline
- Newsletter signup: single email input + subscribe button
- Links: 개인정보처리방침, 이용약관
- Social icons if applicable
- Copyright text
- No excessive bloat - keep minimal like AllStays

---

## Images

### Required Images:
1. **Landing Hero**: NO background image - use gradient or solid color
2. **How It Works Icons**: Custom illustrated icons for 3 steps (SVG)
3. **Feature Cards**: Icon-based, no photos
4. **Recommendation Cards**: Place photos (16:9, high quality)
   - Sample categories: 카페 interior shots, 레저 activity images, 관광지 landmarks
   - 8-10 diverse placeholder images covering all categories
5. **Map Markers**: Custom category-specific icons

### Image Treatment:
- Recommendation cards: subtle shadow, rounded corners (12px)
- Lazy loading for performance
- WebP format with fallbacks

---

## Animations

**Minimal, Purposeful Only**:
- Page transitions: 200ms fade
- Card hover: subtle lift (4px) with shadow increase
- Button press: scale(0.98)
- Battery slider: color transition (300ms)
- Loading spinner: continuous rotation
- NO scroll-triggered animations, parallax, or excessive motion

---

## Critical Mobile Considerations

- **Touch Targets**: Minimum 44x44px for all interactive elements
- **Sticky CTAs**: Bottom-fixed on mobile for primary actions
- **Thumb Zone**: Important actions in bottom 2/3 of screen
- **Horizontal Scrolling**: Categories and tags use horizontal scroll on mobile
- **Safe Areas**: Account for notches and bottom indicators
- **GPS Permission**: Clear modal explaining why location is needed

---

## Accessibility

- **Contrast**: Minimum 4.5:1 for all text
- **Focus States**: Visible keyboard navigation indicators
- **ARIA Labels**: All interactive elements properly labeled
- **Screen Reader**: Descriptive text for image-only content
- **Form Validation**: Clear error messages in Korean

---

## Korean Language Design Considerations

- Increased line-height (1.7) for Korean text readability
- Use Pretendard or similar well-designed Korean font
- Appropriate spacing between Korean and English/numbers
- Cultural color associations: red for energy, green for calm, blue for trust