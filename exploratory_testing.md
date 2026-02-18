# Exploratory Testing Report - Metrobi

**Date:** 2026-02-18

## Objective
Identify UX issues, edge cases, and unexpected behaviors not covered by automated tests.

## Areas Explored
- Login / Authentication Flow
- Registration Flow (External Portal)
- Responsive Design (Mobile vs Desktop)

## Findings

### 1. Navigation Behavior
- **Issue:** "Join for FREE" button on `test-deliver.metrobi.com` redirects to an external site `metrobi.com/register-v3/`.
- **Impact:** Low but could be confusing for users expecting to stay within the same dashboard sub-domain.
- **Recommendation:** Clearer labeling or opening in a new tab if it's considered an external resource.

### 2. Login Page Visuals
- **Observation:** Very clean Material UI design.
- **Micro-interaction:** Password toggle works smoothly. 
- **Validation:** Error messages are clear and well-positioned.

### 3. Registration V3 Form
- **Strength:** Stable IDs (`#full_name`, `#email`) make it highly testable.
- **Limitation:** Lack of client-side password creation (auto-generated) might surprise some users.

## Conclusion
The application is robust and follows modern design patterns. The use of Material UI provides a consistent and accessible interface. Automated tests cover the core flows, and exploratory testing confirms a high level of visual integrity.
