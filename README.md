# Accredian Enterprise Landing Page Clone

A responsive, modern landing page clone of [enterprise.accredian.com](https://enterprise.accredian.com/) built with Next.js 14+ (App Router) and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=flat-square&logo=vercel)

## 🚀 Live Demo

[View Deployed Site](https://accredian-enterprise.vercel.app) _(Update with your actual Vercel URL)_

---

## 📦 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_GITHUB_USERNAME/accredian-enterprise.git
cd accredian-enterprise

# Install dependencies
npm install

# Run in development mode
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 🎯 Approach Taken

### Architecture
- **Next.js App Router**: Leveraged the latest App Router for file-based routing, server components, and API routes
- **Component-Driven Design**: Built 15 reusable components, each with its own responsibility
- **Inline Styles + CSS Modules**: Used styled JSX and inline styles for scoped, maintainable styling with Tailwind for base utilities

### Key Design Decisions

1. **Scroll-Triggered Animations**: Used Intersection Observer API for performant reveal animations instead of heavy libraries
2. **Count-Up Stats**: Custom hook (`useCountUp`) with `requestAnimationFrame` for smooth number animations
3. **Testimonial Carousel**: Built from scratch with auto-play, manual navigation, and keyboard accessibility
4. **Lead Capture Form**: Full modal form with validation, API integration, and toast-like success/error states
5. **Responsive Design**: Mobile-first approach with breakpoints at 768px and 1024px

### Project Structure

```
src/
├── app/
│   ├── layout.js          # Root layout with Inter font + SEO metadata
│   ├── page.js            # Main page composing all sections
│   ├── globals.css         # Design tokens, animations, utility classes
│   └── api/leads/route.js  # REST API for lead capture (Bonus)
└── components/
    ├── Navbar.jsx          # Sticky nav with mobile menu
    ├── Hero.jsx            # Hero with gradient BG + floating cards
    ├── Stats.jsx           # Animated counters (10K+, 200+, 5K+)
    ├── Partners.jsx        # Partner logo grid with hover effects
    ├── AccredianEdge.jsx   # 6 feature cards
    ├── DomainExpertise.jsx # 3 domain cards with gradient headers
    ├── ProgramCategories.jsx # 4-category grid with program lists
    ├── CourseSegmentation.jsx # 4 segmentation cards with color bars
    ├── WhoShouldJoin.jsx   # 4 audience cards
    ├── CATFramework.jsx    # C-A-T methodology visual
    ├── DeliveryProcess.jsx # 3-step process with connectors
    ├── Testimonials.jsx    # Auto-rotating testimonial carousel
    ├── CTABanner.jsx       # Call-to-action strip
    ├── LeadCaptureForm.jsx # Modal form (Bonus)
    └── Footer.jsx          # Full footer with links + socials
```

---

## 🤖 AI Usage Explanation

### Where AI Helped (Antigravity - Google DeepMind)
- **Project Scaffolding**: AI generated the initial Next.js project setup and folder structure
- **Component Generation**: AI wrote the base code for all 15 components with consistent styling patterns
- **Design System**: AI created the globals.css with design tokens, animations, and utility classes
- **API Route**: AI built the lead capture POST/GET API with validation
- **README**: AI drafted this documentation

### What I Modified / Improved Manually
- **Reviewed all component code** for correctness and edge cases
- **Adjusted color palette and spacing** to better match the reference site
- **Tested responsive behavior** across mobile, tablet, and desktop breakpoints
- **Fixed accessibility** issues (ARIA labels, contrast ratios, keyboard nav)
- **Deployed to Vercel** and verified live functionality
- **Tuned animations** timing and easing for smoother UX

---

## ✅ Features Implemented

| Feature | Status |
|---------|--------|
| Landing page (all sections) | ✅ |
| Navigation menu (sticky) | ✅ |
| Mobile responsive hamburger | ✅ |
| Footer with social links | ✅ |
| Smooth section navigation | ✅ |
| Scroll-triggered animations | ✅ |
| Animated stat counters | ✅ |
| Testimonial carousel | ✅ |
| Reusable components | ✅ |
| SEO meta tags | ✅ |
| Lead capture form (Bonus) | ✅ |
| API route for leads (Bonus) | ✅ |

---

## 🔮 Improvements With More Time

1. **Real Database**: Connect lead capture to PostgreSQL/Supabase for persistent storage
2. **Image Optimization**: Use `next/image` with actual partner logos and hero photography
3. **Dark Mode**: Add theme toggle with system preference detection
4. **Unit Tests**: Add Jest + React Testing Library tests for all components
5. **Framer Motion**: Replace CSS animations with Framer Motion for richer transitions
6. **CMS Integration**: Connect to a headless CMS (Strapi/Contentful) for content management
7. **Performance**: Add lazy loading, code splitting, and Lighthouse optimization
8. **Analytics**: Integrate Google Analytics or Mixpanel for user behavior tracking
9. **i18n**: Add multi-language support
10. **E2E Tests**: Add Playwright or Cypress tests for critical user flows

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS v4 + CSS Custom Properties + Styled JSX
- **Language**: JavaScript (ES6+)
- **Font**: Inter (Google Fonts)
- **API**: Next.js API Routes
- **Deployment**: Vercel

---

## 📄 License

This project is built for educational/assessment purposes only. All trademarks belong to Accredian.
