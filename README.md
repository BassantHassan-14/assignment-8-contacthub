# 📇 ContactHub

### Smart Contact Manager

A clean, responsive contact manager built with **HTML, CSS, Bootstrap and vanilla JavaScript**.
Add, edit, search and organize your contacts. Everything is saved in your browser.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)

🔗 **[Live Demo](https://bassanthassan-14.github.io/assignment-8-contacthub/)**

---

## ✨ Features

### 📋 Contact Management
- **Add, edit and delete** contacts through a clean popup form
- **Delete confirmation** before removing any contact
- **Data persistence** with `localStorage`, so contacts stay after refreshing the page
- **Groups**: Family, Friends, Work, School or Other
- **Auto avatars** with the contact's initials and a random gradient color

### ⭐ Favorites & ❤️ Emergency
- Mark any contact as **Favorite** or **Emergency** from the form or straight from the card
- Badges on the avatar show the contact's status at a glance
- **Sidebar sections** for quick access to favorites and emergency contacts, with a one-tap call button
- **Live counters** for total, favorite and emergency contacts

### 🔍 Search
- Instant search by **name, phone or email** while typing

### 📭 Empty States
- A friendly **"No contacts found"** message appears when:
  - the user opens the app for the first time and has no contacts yet
  - the last contact is deleted
  - a search returns no results (with a hint to try a different search)
- The Favorites and Emergency sidebars show their own empty messages too

### ✅ Validation
| Field | Rule |
| --- | --- |
| Full Name | Letters and spaces only, 2 to 50 characters (required) |
| Phone | Valid Egyptian number, e.g. `01012345678`, `+201012345678`, `00201012345678` (required) |
| Email | Valid email format |

- Inline error messages update while typing
- **Duplicate phone check** stops saving two contacts with the same number
- Friendly alerts powered by **SweetAlert2**

### 📞 Quick Actions
- **Call** a contact with `tel:` links
- **Email** a contact with `mailto:` links

### 📱 Responsive Design
- Fixed navbar that stays on one line on mobile: the subtitle, bell and settings icons hide, and the button shortens to **"+ Add"**
- Contact cards switch from two columns to one on small screens
- Sticky sidebar on large screens that moves below the contacts on smaller ones

---

## 🛠️ Built With

| Technology | Usage |
| --- | --- |
| **HTML5** | Page structure |
| **CSS3** | Custom styles, animations and media queries |
| **Bootstrap** | Grid system and utility classes |
| **JavaScript (ES6)** | App logic, DOM manipulation and validation |
| **localStorage** | Saving contacts in the browser |
| **Font Awesome** | Icons |
| **SweetAlert2** | Alerts and confirmation dialogs |

---

## 📁 Project Structure

```
assignment-8-contacthub/
├── css/
│   ├── all.min.css            # Font Awesome
│   ├── bootstrap.min.css      # Bootstrap
│   └── style.css              # Custom styles
├── image/                     # Profile avatar
├── js/
│   ├── all.min.js             # Font Awesome
│   ├── bootstrap.bundle.min.js
│   └── index.js               # App logic
├── webfonts/                  # Font Awesome fonts
├── index.html                 # Main page
└── README.md
```

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/BassantHassan-14/assignment-8-contacthub.git

# 2. Go to the project folder
cd assignment-8-contacthub
```

3. Open `index.html` in your browser, or run it with the **Live Server** extension in VS Code.

No installation or build step is needed.

---

## 📖 How to Use

1. Click **Add Contact** in the navbar.
2. Enter the **name** and **phone number** (required), and optionally the email, address, group and notes.
3. Tick **Favorite** or **Emergency** if you want, then click **Save Contact**.
4. Use the buttons on each card to **call, email, star, mark as emergency, edit or delete**.
5. Type in the search bar to find any contact instantly.

---

## 🧠 What I Learned

- Building full **CRUD** operations with vanilla JavaScript
- Storing and reading data with **localStorage** and `JSON.stringify` / `JSON.parse`
- Rendering dynamic HTML with **template literals**
- Validating forms with **regular expressions**
- Designing **empty states** so the UI never looks broken when there's no data
- Making a layout **responsive** with media queries
- Why a parent with `backdrop-filter` or `transform` changes how its `position: fixed` children behave, and why modals belong outside the navbar

---

## 👩‍💻 Author

**Bassant Hassan**

[![GitHub](https://img.shields.io/badge/GitHub-BassantHassan--14-181717?style=flat&logo=github)](https://github.com/BassantHassan-14)
