"use strict";

/**
 * Responsive Product Pricing Cards — Billing Toggle & Plan Selection
 * Reads all pricing values from HTML data-monthly / data-yearly attributes
 * so no prices are duplicated in JavaScript.
 */

const toggleButtons = {
  monthly: document.getElementById("monthly"),
  yearly: document.getElementById("yearly"),
};

const priceElements = document.querySelectorAll(".price");
const unitElements = document.querySelectorAll(".unit");
const billingNotes = document.querySelectorAll(".billing-note");
const ctaButtons = document.querySelectorAll(".cta-btn");
const selectionStatus = document.getElementById("selection-status");

let currentPeriod = "monthly";
let selectedPlan = "";

/**
 * Update all displayed prices, units, notes, and toggle button ARIA states.
 * @param {"monthly" | "yearly"} period
 */
function setPeriod(period) {
  currentPeriod = period;

  priceElements.forEach((priceEl) => {
    priceEl.textContent = priceEl.dataset[period];
  });

  unitElements.forEach((unitEl) => {
    unitEl.textContent = period === "monthly" ? "per month" : "per year";
  });

  const noteKey = period === "monthly" ? "monthlyNote" : "yearlyNote";
  billingNotes.forEach((noteEl) => {
    noteEl.textContent = noteEl.dataset[noteKey];
  });

  Object.keys(toggleButtons).forEach((key) => {
    const isActive = key === period;
    toggleButtons[key].setAttribute("aria-pressed", String(isActive));
    toggleButtons[key].classList.toggle("active", isActive);
  });

  if (selectedPlan) {
    announcePlanSelection(selectedPlan);
  }
}

/**
 * Display accessible confirmation when a user clicks a plan CTA button.
 * @param {string} planName
 */
function announcePlanSelection(planName) {
  const activeCard = document
    .querySelector(`.cta-btn[data-plan="${planName}"]`)
    ?.closest(".pricing-card");
  if (!activeCard) return;

  const currentPrice = activeCard.querySelector(".price")?.textContent ?? "";
  const currentUnit = activeCard.querySelector(".unit")?.textContent ?? "";
  const periodLabel = currentPeriod === "monthly" ? "Monthly" : "Yearly";

  selectionStatus.hidden = false;
  selectionStatus.textContent = `${planName} plan selected (${periodLabel} billing — $${currentPrice} ${currentUnit}).`;
}

toggleButtons.monthly.addEventListener("click", () => setPeriod("monthly"));
toggleButtons.yearly.addEventListener("click", () => setPeriod("yearly"));

ctaButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedPlan = btn.dataset.plan || "";
    announcePlanSelection(selectedPlan);
  });
});

/* Initialize in Monthly mode */
setPeriod("monthly");
