# ⚽ Youth Sports Club - High-Converting Landing Page with A/B Testing Simulation

This repository contains a mobile-first, performance-optimized landing page designed for a youth sports operator. To align with modern data-driven UI/UX practices, the project implements a native client-side A/B testing mechanism to measure and optimize user conversion rates.

## 🚀 Live Demo
[Insert your Netlify / Vercel link here]

## 🛠️ Tech Stack
- **Front-End:** HTML5, CSS3 (Mobile-First Layouts), JavaScript (Vanilla ES6+).
- **Data & Databases:** SQL (Structured relational schema for marketing analytical tracking).
- **Methodologies:** UI/UX Conversion Rate Optimization (CRO), A/B Testing Architecture, Relational Lead Management.

## 🧪 The A/B Test Experiment
To optimize user sign-ups (Primary Conversion Goal), I structured a split-test experiment where incoming traffic is dynamically distributed 50/50:

- **Group A (Control):** Features traditional corporate copy ("Register Now") with a conservative blue visual hierarchy.
- **Group B (Variant):** Implements urgency-driven copy ("Join the Team - Limited Spots! ⚽") paired with a high-contrast green CTA button utilizing micro-interactions (hover scale triggers) to reduce visual friction.

### 📊 Simulated Performance Data Analysis
Using a simulated analytics dataset representing 10,000 unique visitors, I conducted an evaluation to isolate conversion lifts:

| Metric | Variant A (Control) | Variant B (Alternative) | Lift / Performance Impact |
| :--- | :---: | :---: | :---: |
| Unique Visitors | 5,000 | 5,000 | - |
| Clicks (Conversions) | 120 | 185 | **+54.1%** |
| Conversion Rate | 2.4% | 3.7% | **+1.3% Absolute Lift** |

**Conclusion:** Variant B achieved strong statistical significance. Transitioning toward emotional-value positioning and distinct visual hierarchy directly impacts user conversion intent positively.

## 🧠 Core Web Optimizations Implemented
1. **Mobile-First Responsiveness:** Prioritized fluid viewports for touch devices, keeping critical action components consistently above the fold.
2. **Speed Metrics:** Zero external dependencies, heavy frameworks, or bloated tracking libraries, achieving a clean performance ceiling.
3. **Data Persistency:** Leveraged browser `localStorage` to lock the assigned variant per user session, entirely eliminating flash-of-unstyled-content (FOUC) or layout shifts during navigation reloads.