# React Validated Identity Form

## Introduction

This project is a responsive React-based registration form that performs real-time validation on user inputs. The application ensures that all required fields are correctly filled before allowing submission. Upon successful submission, the user is redirected to a new page displaying the submitted information using React Router.

This project was developed as part of the **Introduction to React Assignment**.

---

## Features

* First Name validation
* Last Name validation
* Username validation
* Email validation
* Password validation
* Show/Hide Password functionality
* Phone Number validation
* Country Code input
* Country selection
* Dynamic City selection
* PAN Card validation
* Aadhaar Number validation
* Real-time error messages
* Error highlighting for invalid fields
* Submit button disabled until form is valid
* React Router navigation
* Responsive user interface

---

## Technologies Used

* React
* TypeScript
* React Router DOM
* Tailwind CSS
* Vite
* Lucide React Icons

---

## Project Structure

```text
src/
│
├── components/
│   ├── RegistrationForm.tsx
│   ├── FormField.tsx
│   └── ErrorMessage.tsx
│
├── pages/
│   └── SuccessPage.tsx
│
├── data/
│   └── countries.ts
│
├── utils/
│   └── validation.ts
│
├── App.tsx
└── main.tsx
```

---

## Validation Rules

| Field        | Validation           |
| ------------ | -------------------- |
| First Name   | Required             |
| Last Name    | Required             |
| Username     | Required             |
| Email        | Valid email format   |
| Password     | Minimum 6 characters |
| Phone Number | 10 digits            |
| Country      | Required             |
| City         | Required             |
| PAN          | Valid PAN format     |
| Aadhaar      | 12 digits            |

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd react-validated-identity-form
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:5173
```

---

## Usage

1. Fill all required fields.
2. Invalid inputs will display error messages.
3. The Submit button remains disabled until all validations pass.
4. Click Submit after entering valid data.
5. The application redirects to a Success Page displaying the submitted information.

---

## Screenshots

Add screenshots of:

* Registration Form
* Validation Errors
* Success Page

---

## Assignment Requirements Covered

* React Form Creation
* useState for Input Tracking
* Conditional Rendering
* Field Validation
* Password Show/Hide
* Error Highlighting
* Disabled Submit Button
* React Router Navigation
* Responsive Design
* Display Submitted Details on New Route

---

## Author

Developed as part of the React Assignment – Introduction to React.
