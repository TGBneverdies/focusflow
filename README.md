# FocusFlow

A lightweight, browser-based study timer and task list. FocusFlow is a small beginner-friendly project built with plain HTML, CSS, and JavaScript—no framework or build step required.

## Features

- 25-minute focus, 5-minute short-break, and 15-minute long-break presets
- Start, pause, resume, and reset controls
- Simple task list with completion and delete actions
- Tasks saved locally in the browser using `localStorage`
- Responsive layout for desktop and mobile
- Optional browser notification when a timer finishes (if notification permission is already granted)

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Choose a timer mode and press **Start focus**.
4. Add study tasks in the task-list section.

No dependencies, account, server, or API key are required.

## Project structure

- `index.html` — page structure
- `style.css` — layout and visual styling
- `app.js` — timer and task-list behavior

## Privacy

Tasks are stored in the current browser's local storage. They are not sent to a server. Clearing browser site data may remove them.

## Contributing

Bug reports and small improvements are welcome. Please describe the change and test it in a current desktop or mobile browser.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
