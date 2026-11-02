# Phase 10: Get Involved & Donations

## Routes and page content

- `/get-involved` presents five participation paths, a factual community-participation overview, and links to the four documented work areas.
- `/get-involved/volunteer` describes possible contribution areas and a proposed inquiry process. It does not claim open volunteer positions.
- `/get-involved/internship` is an expression-of-interest page, not a vacancy notice. It makes no promise about dates, duration, stipend, certificates, or placement.
- `/get-involved/partner` describes possible program, knowledge, academic, institutional, community, and technical collaboration. It distinguishes possibilities from confirmed partnerships.
- `/get-involved/csr` describes potential collaboration across Health, Education, Environment, and Livelihood. It does not claim CSR eligibility or funding qualification.
- `/donate` explains that online donations are unavailable because the project has no verified payment destination. It links to the four program-area pages and organization-supplied social profiles for inquiries.

No suitable approved volunteer or organizational photos were available, so pages use text and the existing design system rather than presenting an unrelated image as documentary evidence.

## Forms and fields

`src/features/get-involved/components/InquiryForm.tsx` is a reusable React Hook Form + Zod validated form. Labels, required indicators, field-level messages, linked error summaries, visible focus styles, consent acknowledgement, and local-only submission feedback are included. No resume upload is offered because secure storage is not configured.

| Form | Fields |
| --- | --- |
| Volunteer | Full name, email, phone, city, area of interest, skills, availability, previous experience, message, consent |
| Internship | Full name, email, phone, institution, course/degree, area of interest, skills, preferred duration, availability, message, consent |
| Partner | Organization name, contact person, designation, email, phone, organization type, area of interest, proposed collaboration, message, consent |
| CSR | Organization name, contact person, designation, official email, phone, CSR interest area, proposed collaboration, optional indicative budget, message, consent |

Required fields and email/phone formats are validated locally. Form submission is not connected: valid entries display an explicit message that nothing was sent or stored. No fake API or success state was added. Browser network checks recorded no POST requests.

## Donation and contact information

The source PDF and project assets do not contain a verified bank account, IFSC, UPI ID, QR code, payment gateway, public donation email/phone, tax exemption information, or donation receipt process. Registration details are also unset in the shared organization configuration. No payment method, tax benefit, receipt promise, allocation chart, or financial ratio is displayed.

The PRANYUS social profile URLs previously supplied by the organization are available as inquiry destinations. They are presented as social profiles, not payment methods. Public phone/email values remain `null`; no contact details were invented.

## Navigation and CTA integration

Header and mobile navigation now expose the Get Involved overview, Volunteer, Internship, Partner, and CSR routes. Footer destinations are updated. The header/mobile Donate CTAs, footer Donate link, homepage donation CTA, Bhavan support links, and Impact support CTA point to `/donate`. The homepage hero Get Involved CTA and About CTA point to `/get-involved`.

## SEO, privacy, and security

Each route has a unique title, description, and Open Graph title/description. No canonical host is configured in the project. Forms do not make network requests, place values in the URL, upload files, write to local storage, or persist data. Values remain only in temporary React Hook Form state for the current page session. The project has no published privacy policy route or verified form destination; the UI states this limitation and asks people not to enter sensitive information.

## QA results

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed without warnings.
- `npm run build`: passed; all six new routes appear in the production route table.
- Production browser route checks: all six routes loaded with expected titles and H1s; no broken images, 404 responses, console errors, or failed network responses.
- Responsive checks: `/get-involved`, `/get-involved/volunteer`, and `/donate` checked at 320, 375, 430, 768, 1024, 1280, and 1440 pixels; no horizontal overflow.
- Forms: required fields and consent errors were displayed and focused; invalid email and phone were rejected; all four forms accepted valid test inputs and showed the unconnected status; no POST request occurred.
- Donate links: homepage header, mobile menu, homepage Bhavan CTA, footer, homepage giving CTA, and Impact CTA pointed to `/donate`.
- Keyboard/mobile navigation: desktop Get Involved dropdown opened with ArrowDown and exposed five routes. Mobile navigation opened, showed Donate links to `/donate`, and Escape closed the drawer and restored body scrolling.
- No full screen-reader/assistive-technology audit was performed.

## Known limitations and information needed

The organization must provide a secure form destination and a privacy policy before inquiry forms can transmit personal details. It must also confirm public contact information, volunteer/internship processes and openings, internship terms, and any partnership/CSR terms. A verified payment destination, finance contact, bank/UPI details, and approved tax/receipt statements are needed before online donation instructions can be added. This phase does not process payments or submissions.
