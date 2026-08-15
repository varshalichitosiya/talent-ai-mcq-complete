# Talent AI MCQ Assessment — Tailwind CSS

A complete React + Vite MCQ assessment module designed to be embedded into a Talent AI website.

## Tech stack
- React
- Vite
- Tailwind CSS v4
- JavaScript

## Run in Windows CMD

1. Extract the ZIP.
2. Open Command Prompt.
3. Go to the project folder:
   `cd Downloads\talent-ai-mcq-complete`
4. Install packages:
   `npm install`
5. Start the development server:
   `npm run dev`
6. Open the localhost URL shown by Vite.

## Build for production

`npm run build`

## Project structure

- `src/components/McqModule.jsx` — reusable MCQ component
- `src/data/questions.js` — question data
- `src/index.css` — Tailwind import only
- `src/main.jsx` — app entry and UI
- `vite.config.js` — Vite + Tailwind configuration

## For Talent AI integration

The assessment UI is kept as a React component so it can be moved into an existing Talent AI React project. In a larger project, keep `McqModule.jsx` and `questions.js` as separate modules and replace the local question array with API data when the backend endpoint is available.
