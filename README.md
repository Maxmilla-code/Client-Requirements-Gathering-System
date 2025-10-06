# Requify – Client Requirements Gathering System

**Requify** is a lightweight web application designed to streamline how clients submit their project requirements to developers. The MVP focuses on building a simple, functional system where users can fill out structured project forms, review their submissions, and manage them from a local dashboard.

---

## 📖 Table of Contents

- [About The Project](#about-the-project)
- [✨ Features](#-features)
- [🛠️ Technology Stack](#️-technology-stack)
- [🚀 Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [📄 Application Documentation](#-application-documentation)
  - [User Flow](#user-flow)
  - [Local Storage](#local-storage)
- [🤝 Contributing](#-contributing)
- [📝 License](#-license)

---

## About The Project

Requify provides a structured way for clients to input project information, stores and displays submissions locally for easy access, and delivers a smooth, responsive, and error-free user experience. The system is designed to be lightweight, fully functional, and easy to extend later for database integration or admin viewing.

---

## ✨ Features

- **Landing Page:** A clean, modern landing page introducing the application.
- **Client Dashboard:** A central hub to view, create, edit, and delete requirement forms.
- **New Requirement Form:** A structured form for clients to input project details, including:
  - Project Name
  - Description
  - Scope & Goals
  - Key Features (dynamic list)
  - Estimated Budget
  - Project Deadline
- **Submission Pages:**
  - A success screen to confirm form submission.
  - A detailed view page to review individual submissions.
  - PDF download functionality for submitted forms.
- **Local Storage:** All form data is persisted locally in the browser's local storage, ensuring offline access and data privacy.
- **Responsive Design:** The application is fully responsive and works on all screen sizes.

---

## 🛠️ Technology Stack

- **[Next.js](https://nextjs.org/)** – React Framework
- **[TypeScript](https://www.typescriptlang.org/)** – JavaScript with syntax for types.
- **[Tailwind CSS](https://tailwindcss.com/)** – A utility-first CSS framework.
- **[Shadcn UI](https://ui.shadcn.com/)** – Re-usable components built using Radix UI and Tailwind CSS.
- **[Framer Motion](https://www.framer.com/motion/)** – For simple animations.
- **[jsPDF](https://github.com/parallax/jsPDF)** – For generating PDF documents.

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have `pnpm` installed. If you don't have it, you can install it with `npm`:

```sh
npm install -g pnpm
```

### Installation

1.  **Clone the repo**
    ```sh
    git clone https://github.com/your-username/requify.git
    ```
2.  **Install PNPM packages**
    ```sh
    pnpm install
    ```
3.  **Run the development server**
    ```sh
    pnpm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📄 Application Documentation

### User Flow

1.  **Landing Page:** The user is greeted with a landing page that explains the purpose of Requify. From here, they can navigate to the dashboard or learn more about the application.
2.  **Dashboard:** The dashboard displays a table of all previously submitted requirement forms. If no forms have been submitted, it shows an empty state with a call to action to create a new one.
3.  **New Requirement Form:** By clicking the "New Requirement" button, the user is taken to a form where they can fill out the details of their project. The form includes validation to ensure all required fields are filled out.
4.  **Submission Success:** After submitting the form, the user is redirected to a success screen that confirms their submission. From here, they can go back to the dashboard, view a summary of their submission, or download the submission as a PDF.
5.  **Detailed Submission View:** From the dashboard, the user can click on any form to view its full details in a read-only format.
6.  **Edit and Delete:** The user can edit or delete any existing form from the dashboard. Deleting a form will show a confirmation dialog to prevent accidental deletions.

### Local Storage

All requirement submissions are stored as an array of objects in the browser's local storage under the key `requify-forms`. The data structure for each form is as follows:

```json
{
  "id": "1738823992",
  "projectName": "E-commerce Platform",
  "description": "Online store for electronics",
  "scope": "Product listings, cart, checkout",
  "features": ["Add to cart", "Search", "Payment integration"],
  "budget": "$5,000 - $10,000",
  "deadline": "2025-11-30",
  "createdAt": "2025-10-06",
  "status": "Pending"
}
```

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.