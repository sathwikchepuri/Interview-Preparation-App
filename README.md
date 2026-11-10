# Interview Prep Hub

A beginner-friendly, responsive interview preparation web app built with HTML, CSS and vanilla JavaScript.

## Features
- Topic-wise interview questions: Java, DSA, DBMS, Web and HR
- Search questions by keyword
- Mark questions as learned
- Save questions for later
- Short multiple-choice quiz with instant feedback
- Progress tracking
- Saves learning progress and bookmarks in the browser using localStorage
- Responsive layout for phones and computers

## Run locally
1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or open it with a browser.
4. No installation or backend server is required.

## Publish with GitHub Pages
1. Create a GitHub repository and upload `index.html`, `style.css`, `script.js` and `README.md`.
2. Open the repository's **Settings**.
3. Select **Pages** from the left menu.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The published URL will appear in the Pages section.

## Project structure
```text
interview-preparation-app/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Customise
Add more question objects to the `questions` array in `script.js`. Each question uses:
- `id`: a unique number
- `topic`: category name
- `q`: question text
- `a`: answer text
- `learned`: initial learning status

Add quiz objects to the `quizQuestions` array to expand the quiz.

## Note
This is a front-end learning project. It does not include user accounts, a cloud database, AI-generated feedback or server-side storage. Progress is stored only in the current browser.
