# 🎬 BranFlix Movie Database

Welcome to **BranFlix**, a movie database web application that allows users to log in, search for movies, view detailed movie information, and explore movie data using the **OMDb API**.

This project was built as part of my web development portfolio to demonstrate my skills in **HTML, CSS, JavaScript, API integration, DOM manipulation, responsive design, and front-end application development**.

## 🚀 Live Demo

**BranFlix Movie Database:**
https://bbrown1028.github.io/BranFlix-MovieDatabase-/

## 📸 Project Overview

BranFlix provides users with a simple movie-browsing experience. Users begin at the login screen and are taken to the movie database after successfully logging in.

The application uses the OMDb API to retrieve real movie information and display it dynamically on the page.

## ✨ Features

* 🔐 Login screen
* 👤 User-created login credentials
* 🎬 Movie search
* 🔎 Search results using real movie data
* 📖 Detailed movie information
* ⭐ Movie ratings
* 🎭 Movie genres
* 📅 Release dates
* 🎥 Movie information and trailers where available
* 🖼️ Movie posters
* 📱 Responsive design
* 🌙 Dark-themed movie interface
* 💾 Login state using browser local storage
* ⚡ Dynamic content generated with JavaScript

## 🔑 Login Information

BranFlix is designed as a **front-end demonstration project**.

For the demo, users can create their own username and password rather than using a single shared password.

**Important:** This project does not use a production authentication system or secure backend database. Login information is handled on the client side for demonstration purposes.

### Example

You can create credentials such as:

```text
Username: Brandon
Password: BranFlix123
```

The password can be whatever you choose when using the demo.

> **Security Note:** Do not use real passwords or sensitive personal information with this demo application.

## 🛠️ Technologies Used

### Front End

* HTML5
* CSS3
* JavaScript
* Responsive Web Design
* DOM Manipulation
* Local Storage

### API

**OMDb API**

The application uses the OMDb API to retrieve movie information dynamically.

API documentation:

https://www.omdbapi.com/

### Development Tools

* Git
* GitHub
* GitHub Pages
* Visual Studio Code
* Chrome Developer Tools

## 📂 Project Structure

```text
BranFlix-MovieDatabase/
│
├── index.html          # Login page
├── Login.js            # Login functionality
├── Login.css           # Login page styling
│
├── movie.html          # Main movie database
├── movie.js            # Movie search and API functionality
├── movie.css           # Movie database styling
│
├── images/             # Project images/assets
│
└── README.md           # Project documentation
```

## 🔄 How It Works

### 1. Login

When users visit BranFlix, they are presented with the login screen.

Users enter their login credentials and submit the form.

### 2. Authentication

The application checks the login information using JavaScript and stores the login state in the browser's local storage.

### 3. Movie Database

After logging in, the user is taken to the main movie database.

### 4. Movie Search

Users can search for movies using the search functionality.

JavaScript sends a request to the OMDb API and receives movie information.

### 5. Dynamic Results

The application takes the API response and dynamically creates movie cards containing information such as:

* Movie poster
* Title
* Release year
* Genre
* Rating
* Additional movie information

## 🧠 What I Learned

This project helped me strengthen my understanding of several important web development concepts.

### JavaScript

* Functions
* Variables
* Conditional statements
* Event listeners
* DOM manipulation
* Fetch API
* JSON data
* Error handling
* Local storage

### API Integration

I learned how to:

1. Send requests to an external API.
2. Receive JSON data.
3. Extract information from API responses.
4. Display API data dynamically on a webpage.
5. Handle situations where a movie cannot be found.

### Responsive Design

I practiced creating a layout that works across different screen sizes, including:

* Desktop
* Tablet
* Mobile devices

### Git & GitHub

This project also gave me experience with:

* Creating repositories
* Uploading projects
* Committing changes
* Managing files
* GitHub Pages
* Deploying a live website

## 🔮 Future Improvements

There are several features I would like to add as the project continues to develop:

* [ ] User registration
* [ ] Secure backend authentication
* [ ] User profiles
* [ ] Favorite movies
* [ ] Watchlist
* [ ] Movie trailers
* [ ] Advanced movie filtering
* [ ] Genre filtering
* [ ] Sort movies by rating or release date
* [ ] Improved search suggestions
* [ ] Pagination
* [ ] Improved mobile interface
* [ ] Backend database
* [ ] React version of the application

## ⚠️ Current Limitations

BranFlix is currently a **front-end portfolio project**.

Because authentication and login state are handled in the browser, this application should not be considered a production-ready authentication system.

A future version could use a backend such as **Node.js/Express** with a database and secure password hashing.

## 🎯 Project Goals

The primary goal of BranFlix is to demonstrate my ability to build a functional web application from the ground up while working with an external API.

The project demonstrates experience with:

**HTML → CSS → JavaScript → APIs → GitHub → Deployment**

It is also part of my continued development toward becoming a **Junior Front-End Developer / Software Developer**.

## 👨‍💻 Developer

**Brandon Brown**

Software Development Student
Vincennes University

### Skills Demonstrated

* HTML
* CSS
* JavaScript
* API Integration
* Fetch API
* Git/GitHub
* Responsive Web Design
* DOM Manipulation
* Local Storage
* Debugging
* Web Deployment

## 📄 License

This project was created for educational and portfolio purposes.

Movie information is provided through the OMDb API.

---

⭐ **If you found this project interesting, feel free to explore the code and live demo!**
