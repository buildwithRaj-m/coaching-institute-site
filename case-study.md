# Bright Future Coaching — Responsive Coaching Institute Website

**Project Type:** Frontend Web Development  
**Status:** Completed and deployed  
**Live Website:** https://bright-future-coaching-omega.vercel.app  
**Source Code:** https://github.com/buildwithRaj-m/coaching-institute-site

## 1. Project Overview

Bright Future Coaching is a responsive, bilingual website concept for a coaching institute offering preparation programs for competitive examinations such as JEE, NEET, UPSC, SSC and Banking.

The website provides a structured one-page layout where students and parents can explore courses, understand the institute's teaching approach and find contact information.

## 2. Project Objective

The objective was to develop a professional coaching institute website that presents educational programs clearly, works across different screen sizes and allows visitors to navigate its content easily.

The project was also designed to develop practical frontend skills through React component architecture, CSS layouts, interactive functionality, accessibility improvements and deployment.

## 3. Target Audience

- Students preparing for competitive examinations.
- Parents and guardians exploring coaching options.
- Visitors interested in course information and institute details.

## 4. Technologies Used

- **React** — Component-based user interface and state management.
- **Vite** — Development environment and production build.
- **JavaScript** — Application logic and interactive functionality.
- **HTML and JSX** — Page structure and components.
- **Plain CSS** — Layout, styling and responsive design.
- **Git and GitHub** — Version control and source code hosting.
- **Vercel** — Production deployment.

## 5. Key Features

**Responsive Design**
- Layouts for desktop, tablet and mobile devices.
- Responsive course, testimonial, feature and contact grids.
- Mobile navigation menu.

**Interactive Functionality**
- Course filtering across JEE, NEET, UPSC, SSC and Banking categories.
- Mobile menu that opens, closes and closes after navigation.
- Section-based navigation.

**Bilingual Support**
- English and Hindi language switching.
- Centralized translation data.
- Dynamic browser title, meta description and HTML document language.

**SEO and Accessibility**
- Page title and meta description.
- Semantic HTML landmarks.
- Keyboard-accessible skip-to-content link.
- Accessible navigation labels and mobile menu state.
- Visible keyboard focus indicators.
- Reduced-motion preference support.

**Contact Information**
- Configurable phone, WhatsApp and email links.
- Demonstration contact information displayed as non-interactive text when real contact details are not configured.

## 6. Technical Implementation Decisions

Rather than treating every page section as one large component, the application was divided into reusable React components.

Course filtering uses React state to determine which course cards should be displayed for the selected category.

English and Hindi content is maintained in a centralized translation object. The selected language controls the displayed content, while an effect updates the browser title, meta description and document language.

The mobile navigation uses local component state, accessible button attributes and event handlers to manage its open and closed behaviour.

## 7. Challenges and Solutions

**Challenge: Handling demonstration contact information safely**

Initially, the contact section displayed placeholder phone, WhatsApp and email values inside clickable links. Because those placeholder strings were non-empty, React treated them as configured contact details and generated `tel:`, `wa.me` and `mailto:` links.

These links could mislead visitors into believing that the demonstration institute had working contact channels.

**Solution:**

The contact configuration values were separated from the displayed placeholder text.

Conditional rendering now follows this behaviour:

- When a real phone number is configured, the component generates a telephone link.
- When a real WhatsApp number is configured, the component generates a WhatsApp link.
- When a real email address is configured, the component generates an email link.
- When contact details are not configured, localized demonstration text is displayed instead of an active link.

This keeps the demonstration honest while retaining the functionality needed when real client details are supplied.

## 8. Testing and Deployment

The website was deployed through Vercel with GitHub integration.

The production version was manually tested for:

- Desktop, tablet and mobile layouts.
- Navigation and interactive buttons.
- Course category filtering.
- English and Hindi switching.
- Contact link destinations.
- Browser console errors.
- Essential network asset loading.
- Page reload behaviour.

All production checks passed.

## 9. Project Screenshots

### Desktop Homepage
![Bright Future Coaching desktop homepage](screenshots/01-homepage.png)

### Courses and Category Filtering
![Courses section](screenshots/02-courses.png)

### About Section
![About section](screenshots/03-about.png)

### Why Choose Us
![Why Choose Us section](screenshots/04-why-choose-us.png)

### Hindi Version
![Hindi website interface](screenshots/05-hindi-version.png)

### Mobile Homepage
![Mobile homepage](screenshots/06-mobile-homepage.png)

### Contact Section
![Contact section](screenshots/07-contact.png)

## 10. Project Scope and Limitations

This is a frontend demonstration project.

It does not include:

- Backend services or database integration.
- User authentication.
- Actual enquiry submission or processing.
- Online payments.
- An admission management system.

The institute details, contact information and student testimonials are illustrative demonstration content, not verified information from a real coaching institute.

The project would require real business content and contact details before deployment for an actual client.