# Responsive Product Pricing Cards (Project 03)

A responsive SaaS pricing section built with **HTML5**, **CSS3**, and **vanilla JavaScript**, following the **InternCircle Task Guide — Fullstack Web Development | Project 03**.

## Folder Structure

```text
pricing-cards/
├── index.html
├── style.css
├── app.js
├── README.md
└── screenshots/
    ├── monthly-1280px.png
    ├── yearly-1280px.png
    ├── tablet-768px.png
    └── mobile-360px.png
```

## Features Implemented

- **Three Original Plans:** **Starter** (`$15/mo` or `$144/yr`), **Pro — Popular** (`$35/mo` or `$336/yr`), and **Team** (`$75/mo` or `$720/yr`), each with 5 features, a 20% annual discount, and a clear CTA button.
- **Accessible Billing Toggle:** Uses real `<button>` elements with `aria-pressed` and `.active` states; reads `data-monthly` and `data-yearly` attributes from HTML without duplicating prices in JS.
- **Highlighted Popular Plan:** Pro plan features a `"Popular"` ribbon, colored border, soft tinted surface, and desktop scale emphasis (`scale(1.03)`).
- **Responsive Layout (`< 800px`):** Uses a 3-column CSS Grid on desktop (`>= 800px`) and stacks into a single column below `800px` with the **Popular** plan placed first via CSS `order: -1`.
- **Hover & Reduced Motion:** Smooth `translateY(-6px)` hover lift and shadow transition, disabled automatically when `prefers-reduced-motion: reduce` is enabled.

## How to Run Locally with VS Code & Live Server

1. Open the `pricing-cards` folder in **Visual Studio Code**.
2. Open `index.html` and click **Go Live** (or right-click `index.html` → **Open with Live Server**).
