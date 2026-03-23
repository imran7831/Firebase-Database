# 📂 Digital Document Manager

## 📌 Project Overview

The **Digital Document Manager** is a web application built using **React.js, Redux Toolkit, Firebase Storage, and Material UI**.
It allows users to upload, manage, view, download, and delete digital documents such as PDFs, images, certificates, and reports.

The application stores files securely in **Firebase Cloud Storage** while **Redux Toolkit** manages the application state and asynchronous file operations.

---

# 🚀 Features

### 📤 Upload Documents

Users can upload files such as:

* PDF documents
* Images
* Certificates
* Resume files
* Reports

Each uploaded file stores:

* File name
* File URL (Download link)

---

### 📄 View Uploaded Files

All uploaded documents are displayed in a **Material UI table layout** with:

* File Name
* Download Button
* Delete Button

---

### ⬇️ Download Files

Users can download any uploaded document directly using the **Download** button.

---

### 🗑 Delete Files

Users can remove unwanted files from **Firebase Storage**, and the UI updates instantly using Redux state management.

---

# 🛠 Tech Stack

| Technology       | Purpose            |
| ---------------- | ------------------ |
| React.js         | Frontend UI        |
| Redux Toolkit    | State Management   |
| Firebase Storage | Cloud File Storage |
| Redux Thunk      | Async operations   |
| Material UI      | UI Components      |

---

# 📁 Project Structure

```
src
│
├── app
│   └── store.js
│
├── features
│   └── fileSlice.js
│
├── components
│   ├── UploadFile.jsx
│   └── FileList.jsx
│
├── firebase
│   └── firebaseConfig.js
│
├── App.jsx
└── main.jsx
```

---

# ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone <repository-url>
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Install required libraries

```
npm install @reduxjs/toolkit react-redux firebase @mui/material @emotion/react @emotion/styled
```

---

### 4️⃣ Start the development server

```
npm run dev
```

Application will run at:

```
http://localhost:5173
```

---

# 🔥 Firebase Configuration

Create a Firebase project and enable **Firebase Storage**.

Example configuration:

```javascript
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
```

---

# 🔐 Firebase Storage Rules (for testing)

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

---

# 📚 Use Case

This system can be used by:

* Students to upload certificates
* Offices to store reports
* Organizations to manage digital documents
* Admins to download and verify files

---

# 🚀 Future Enhancements

* File Preview (PDF / Image)
* Search & Filter documents
* File Categories
* Upload Progress Bar
* Drag & Drop Upload
* User Authentication

---

# 👨‍💻 Author

Developed by **Dev Limbachiya**
