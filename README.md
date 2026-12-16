# React Contacts Project

## About
A React-based contact management project for adding, editing, searching and deleting contacts.

## Features
- Add a new contact with name, email, work and phone number
- Edit contact information
- Delete one contact
- Select and delete multiple contacts
- Search contacts by name or email
- Search and select contacts in bulk delete mode
- Form validation using Formik and Yup
- Confirmation messages before adding, editing and deleting
- Save and manage contacts with Axios and JSON Server

## Technologies Used
- React
- JavaScript
- HTML
- CSS
- Axios
- JSON Server
- Formik
- Yup
- Vite

## Installation

1. Clone the repository:

```bash
git clone https://github.com/alinorozi98/ali-norozi-week18.git
```

2. Go to the project directory:

```bash
cd project-name
```

3. Install dependencies:

```bash
npm install
```

## Usage

First, run JSON Server:

```bash
npm run server
```

Then, in another terminal, run the React project:

```bash
npm run dev
```

Open your browser and visit:

http://localhost:5173/


## Project Structure

```
ali-norozi-week18
│
│
├── src/
│   │
│   ├── component/
│   │   ├── AddContact.jsx
│   │   ├── FormField.jsx
│   │   ├── ContactList.jsx
│   │   ├── RemoveContact.jsx
│   │   ├── Choiss.jsx
│   │   │
│   │   ├── AddContact.module.css
│   │   ├── ContactList.module.css
│   │   ├── Header.module.css
│   │   └── Choiss.module.css
│   │
│   ├── context/
│   │   ├── ContactContext.jsx
│   │   └── HeaderContext.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── validation/
│   │   └── contactSchema.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── global.css
│
├── db.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

## Author

Developed by Your ali norozi
