# Smart User Registration System

A user registration form built with vanilla JavaScript, HTML5, and CSS3 — no frameworks and no build step. It demonstrates form validation, a password-strength meter, and client-side persistence with localStorage.

## Features

- **Form validation** — real-time validation on blur: required fields, email format (regex), minimum 8-character password, password-confirmation matching, duplicate-email prevention
- **Password strength indicator** — Weak / Medium / Strong meter based on length and character variety, updated as you type
- **User experience** — inline success/error states, submit button disabled during processing (prevents double submissions), auto-dismissing success notifications, responsive layout, dark-orange theme
- **Data persistence** — registrations are stored in localStorage and shown in a list, newest first

## Tech Stack

- HTML5 (semantic markup, labelled form fields)
- CSS3 (custom properties, gradients, flexbox/grid)
- Vanilla JavaScript (ES6+), no dependencies

## Folder Structure

```
Smart-user-registration/
├── index.html   # Form markup
├── style.css    # Styling
├── script.js    # Validation, strength meter, storage logic
└── README.md
```

## How to Run

No build process, package installation, or server required:

1. Clone or download this repository.
2. Open `index.html` in any modern browser.
3. Fill in the form and submit — registered users appear in the list below.

## Status

Small front-end learning project. Data lives only in the browser's localStorage — there is no backend, no account system, and passwords are not hashed or sent anywhere. Do not treat it as production authentication.

## Future Enhancements

- Data export (CSV/JSON)
- Search and filter for registered users
- Edit and delete users
- Backend integration with real authentication

---
## Author

Built by **Shruti Yadav** — B.Tech ECE, IIIT Kota (Class of 2027). [GitHub](https://github.com/yadavshruti6) · [LinkedIn](https://www.linkedin.com/in/shruti-yadav-57108a2a3/)


