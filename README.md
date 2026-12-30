# Shraddha Damse - Personal Portfolio

A colourful, responsive portfolio website built with HTML5 and CSS3. It introduces me, my skills and my projects.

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

## About the contact form

The form is a **frontend demo**. The browser checks the fields, but no message is sent or saved.

To make it work with a backend:

1. Add a `name` attribute to each field, for example `name="email"`.
2. Change the form's `action` to your backend URL.
3. Change `method="get"` to `method="post"`.
4. Update the demo note and the success message in `index.html`.

## How to customise

- **Colours:** edit the variables in `:root` at the top of `style.css`.
- **Text:** edit `index.html`. Each section has a comment above it.
- **Pictures:** replace the files in `images/`, then update the `alt` text.

## Technologies

HTML5 and CSS3. No JavaScript, frameworks or paid resources.
