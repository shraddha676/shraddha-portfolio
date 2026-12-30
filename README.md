# Shraddha Damse - Personal Portfolio

A colourful, responsive portfolio website built with HTML5, CSS3 and JavaScript. It introduces me, my skills and my projects.

## About me

- **Name:** Shraddha Damse
- **Title:** Aspiring Full Stack Developer
- **Education:** CSE (IoT), Third Year

## How to open the website

1. Download or clone this folder. Keep all the files together.
2. Double-click `index.html`.

There is nothing to install.

## Files

```text
shraddha-portfolio/
|-- index.html      Page content and structure
|-- style.css       Colours, layout, animations and responsive design
|-- script.js       Dark mode, form validation and Back to Top button
|-- README.md       Project information
`-- images/         Logo, avatar and project illustrations (SVG)
```

## Features

- Sticky navigation that adapts to small screens
- Hero, About, Skills, Projects, Contact and Footer sections
- Layouts for mobile, tablet and desktop, using CSS Grid, Flexbox and media queries
- Hover effects and gentle animations, which switch off if the visitor's device asks for reduced motion
- Semantic HTML, form labels, image alt text and visible keyboard focus
- Original SVG illustrations and free Google Fonts (Poppins and Nunito)

## Week 2: Style It with CSS

- Colour scheme, shadows and fonts stored as CSS variables
- Poppins and Nunito imported from Google Fonts in `style.css`
- Sticky navigation with a soft shadow and an animated underline
- Three project cards side by side on laptops, and one per row on phones
- Hover and focus effects on links, buttons, cards and form fields
- Pastel gradient footer
- Links and buttons at least 44px tall, so they are easy to tap

## Week 3: Add JavaScript

All three features are in `script.js`, which `index.html` loads with `defer`.

### 1. Dark / light mode

- Click the round button in the navigation bar to change the theme.
- A sun shows in light mode and a moon shows in dark mode.
- Your choice is saved with `localStorage`, so it stays after a refresh.

### 2. Contact form validation

- Click **Submit** to check the full name, email address and message.
- Each mistake shows a red border and a message under the field.
- Errors disappear as you correct them.
- A success message appears when everything is valid.

### 3. Back to Top button

- Scroll down more than 300 pixels to see the round arrow button.
- Click it to scroll smoothly back to the top.

### Learning resource

- [MDN: Adding interactivity](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Adding_interactivity)

## About the contact form

The form is a **frontend demo**. JavaScript checks the fields, but no message is sent or saved.

To make it work with a backend:

1. Add a `name` attribute to each field, for example `name="email"`.
2. Change the form's `action` to your backend URL.
3. Change `method="get"` to `method="post"`.
4. In `script.js`, send the data to your backend inside `handleFormSubmit()`.
5. Update the demo note and the success message in `index.html`.

## How to customise

- **Colours:** edit the variables at the top of `style.css`. Light colours are in `:root` and dark colours are in `[data-theme="dark"]`.
- **Text:** edit `index.html`. Each section has a comment above it.
- **Pictures:** replace the files in `images/`, then update the `alt` text.

## Technologies

HTML5, CSS3 and JavaScript. No frameworks, libraries or paid resources.
