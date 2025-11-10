# Notes App - Frontend

This is the frontend for a full-stack notes application, built with React, Tailwind CSS, and Radix UI. It provides a clean interface for users to create, view, edit, and delete their notes, interacting with a separate Express and MongoDB backend.

## ✨ Features

- **Create, Read, Update, Delete (CRUD) Notes**: Full functionality to manage notes.
- **User Authentication**: Integrated with Clerk for user management.
- **Modern UI**: Built with Tailwind CSS for styling and Radix UI for accessible components.
- **Asynchronous Operations**: Fetches and updates notes from a backend API without page reloads.
- **In-line Editing**: Edit notes directly within the note card interface.
- **Responsive Design**: UI components are styled to work across different screen sizes.

## 🚀 Tech Stack

- **React**: A JavaScript library for building user interfaces.
- **Clerk**: Handles user authentication and user data.
- **Axios**: Promise-based HTTP client for making requests to the backend API.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
- **Radix UI**: Unstyled, accessible UI components used for the dialog modal.
- **Vite**: Frontend build tool that provides a fast development experience.

## 📂 Project Structure

Here is an overview of the key files and directories:

```
src/
├── assets/
│   └── react.svg
├── components/
│   ├── ui/             # Re-usable UI components (Button, Card, Input, etc.)
│   ├── NewNoteDialog.jsx # Modal dialog for creating a new note
│   └── NoteCard.jsx      # Component to display and edit a single note
├── lib/
│   ├── api.js          # Axios client and API call definitions (list, create, etc.)
│   └── utils.js        # Utility function (cn) for merging Tailwind classes
├── pages/
│   └── Dashboard.jsx   # Main page component that manages and displays the list of notes
├── App.jsx             # Main application component, sets up layout and routes
├── index.css           # Global styles and Tailwind CSS imports
└── main.jsx            # Main entry point, renders the React app and ClerkProvider
```

## ⚙️ How It Works

1. **Initialization**: The app starts in `src/main.jsx`, which wraps the entire application in `<ClerkProvider>` to handle authentication.
2. **Main App**: `src/App.jsx` serves as the main layout, rendering a header and the `Dashboard` page. It also defines a `fakeUserId` for frontend-only simulation if needed.
3. **Dashboard**: The `Dashboard.jsx` component is the core of the app.
   - On load, it uses an `useEffect` hook to call `NotesAPI.list(frontendUserId)` to fetch the user's notes from the backend.
   - It manages the notes list in its state, along with loading and error statuses.
   - It passes functions down to child components:
     - `createNote` is passed to `NewNoteDialog`.
     - `saveNote` and `deleteNote` are passed to each `NoteCard`.
4. **Creating Notes**:
   - The user clicks the "New Note" button, which opens the `NewNoteDialog` component.
   - Submitting the form in the dialog calls the `createNote` function in `Dashboard.jsx`.
   - `createNote` calls `NotesAPI.create`, sending the new note data (along with `userId` and `userEmail` from Clerk) to the backend.
   - The local state is updated to instantly show the new note at the top of the list.
5. **Editing & Deleting Notes**:
   - Each note is rendered in a `NoteCard` component.
   - Clicking "Edit" toggles an editing state within the card, showing a form with the note's current data.
   - Saving the edit calls the `onSave` prop (which is the `saveNote` function), triggering an API update and refreshing the local state.
   - Clicking "Delete" calls the `onDelete` prop (which is the `deleteNote` function), triggering an API removal and filtering the note from the local state.
6. **API Layer**: All backend communication is handled in `src/lib/api.js`. It uses an Axios client configured with the backend's `baseURL` (from `VITE_API_URL`).

## 📋 Environment Variables

To run this project, you will need to create a `.env.local` file in the root directory and add the following variables:

```
# The URL for your backend API
VITE_API_URL=http://localhost:5000/api

# Your Clerk publishable key
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...

# (Optional) A fake user ID for frontend-only testing
VITE_FAKE_USER_ID=user_...
```

## 🏃‍♂️ Running Locally

1. **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Set up environment variables:**

    - Create a `.env.local` file and add the variables listed above.

4. **Run the development server:**

    ```bash
    npm run dev
    ```

5. Open your browser to `http://localhost:5173` (or the port shown in your terminal).