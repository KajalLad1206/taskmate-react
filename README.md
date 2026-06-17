# Taskmate React

Taskmate React is a React practice app for managing todo items with edit, delete, clear-all, theme switching, and localStorage persistence.

## Overview

The app uses Create React App and stores task data in the browser so the list remains available after refresh. It also lets you switch between multiple themes from the header.

## Demo

Live app: [taskmate-react-ul-kdev.netlify.app](https://taskmate-react-ul-kdev.netlify.app/)

## Screenshot

![Taskmate React output](op.jpeg)

## Features

- Add new tasks with a timestamp
- Edit an existing task inline
- Delete a single task
- Clear all tasks at once
- Save task data in `localStorage`
- Switch between light, medium, dark, and gradient themes

## Available Scripts

In the project directory, run:

- `npm start` - start the development server on `http://localhost:3000`
- `npm test` - launch the test runner
- `npm run build` - create a production build in `build/`
- `npm run eject` - expose the CRA build configuration

## How It Works

- `Header` loads the app logo and saves the selected theme in `localStorage`.
- `AddTask` creates a new task or updates an existing one.
- `ShowTask` lists all tasks, supports edit and delete actions, and shows the task count.

## Notes

This project is a simple task manager practice build and is useful for learning state management, controlled inputs, and browser storage.




