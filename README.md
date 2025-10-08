# Kirana Ghar

A full-stack app with React (Vite) client and Flask/Express servers.

## Structure

`
kirana-ghar/
â”œâ”€â”€ client/
â”‚   â”œâ”€â”€ public/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ pages/
â”‚   â”‚   â”œâ”€â”€ styles/ (Tailwind via index.css)
â”‚   â”‚   â””â”€â”€ main.jsx
â”‚   â”œâ”€â”€ index.html
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ vite.config.js
â”œâ”€â”€ server/
â”‚   â”œâ”€â”€ flask/
â”‚   â”‚   â”œâ”€â”€ app.py
â”‚   â”‚   â”œâ”€â”€ requirements.txt
â”‚   â”‚   â”œâ”€â”€ templates/
â”‚   â”‚   â”œâ”€â”€ static/
â”‚   â”‚   â””â”€â”€ instance/
â”‚   â””â”€â”€ express/
â”‚       â”œâ”€â”€ server.js
â”‚       â”œâ”€â”€ models/
â”‚       â”œâ”€â”€ package.json
â”‚       â””â”€â”€ seedProducts.js
â”œâ”€â”€ .gitignore
â”œâ”€â”€ README.md
â””â”€â”€ package.json
`

## Run

### Client
`ash
npm install --prefix client
npm run dev --prefix client
`

### Flask API
`ash
pip install -r server/flask/requirements.txt
python server/flask/app.py
`

### Express API (optional)
`ash
npm install --prefix server/express
npm start --prefix server/express
`

- Client dev server: http://localhost:3000
- Flask API: http://localhost:5000
- Express API: http://localhost:5000 (adjust PORT if needed)

## Notes
- Vite proxy for /api is set in client/vite.config.js.
- React axios base URL is http://localhost:5000/api in client/src/services/api.js.
- Flask templates/static are resolved relative to app.py in server/flask.
