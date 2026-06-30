# GiveByte

The best food delivery app!

# Overview
Our application is a full-stack food delivery platform simulating a Wolt-like experience. In this version of the project, the system is split into four main parts that work seamlessly together:

1. **The Mobile Client:** A React Native application providing a complete mobile user flow and interface, mirroring the functionality of the web app.
2. **The Web Client:** A dynamic Web application built with React, providing a complete user flow and interface for browsers.
3. **The Web Server:** Written in Node.js (Express) using MVC architecture. It provides a RESTful API and manages the food delivery data (users, restaurants, menus, orders) persistently using **MongoDB** via Mongoose.
4. **The Recommendation Server:** Written in C++. This server is fully integrated with the system via TCP sockets and actively serves personalized restaurant recommendations to logged-in users based on their past orders.

## Screenshots & System Demonstration

Please refer to the [GiveByte Wiki](wiki/wiki.md) for a complete visual demonstration of the system, including how to bring up the environment, login/registration flows, and full usage of both the Mobile App and the Web App.


## Work Process
We manage our development process using Jira and GitHub. 
* We use **Jira** to plan sprints, track user stories, epics, and tasks.
* We conduct regular Scrum meetings to track our progress.
* Every Jira issue is linked to a GitHub feature branch, keeping our work organized and ensuring that the Jira board updates automatically with branch and pull request statuses.
* All code is integrated into the main branch strictly via pull requests that require a code review by another team member.

## How it works
Users interact with the system entirely through the **React Native App** and the **React Web Frontend**. There is no need to manually send HTTP requests or use tools like Postman—all core functionality (registering, logging in, browsing restaurants, adding items to the cart, and placing orders) is fully supported and executed via the UI. 

When a user browses the app, the client communicates with the Web API. The Node.js server processes these requests and saves the data to the **MongoDB** database. It also manages the background TCP connection to the C++ server without blocking the user's web experience. The web client, web server, and recommendation server run simultaneously in isolated containers using Docker and docker-compose.

## Version Control and Branching
To ensure a clear separation between the assignments:
* **Assignment 2:** The TCP server, recommendation algorithm, and all the C++ code can be viewed here: https://github.com/RonGo201/GiveByte2
* **Assignment 3:** The Node.js Web Server and MVC architecture can be viewed here: https://github.com/OfekM2/GiveByte3
* **Assignment 4:** Integration of the React Frontend, complete UI, and end-to-end functionality can be viewed here: https://github.com/OfekM2/GiveByte4
* **Assignment 5:** Addition of the React Native Mobile app, transition to persistent MongoDB storage, and full integration of the c++ recommendation system.

## How to run

**Important Prerequisite:** Before running `docker-compose up`, make sure to assign a random string to the `JWT_SECRET` variable inside .env file. This step is necessary in order to keep the token secret as required.

Run the app using Docker:
* The TCP server is on port `8080` by default (use `TCP_PORT` in `.env` to change).
* The MongoDB server is exposed on port `27017`.
* The MVC Node.js server is on port `3000` by default (use `MVC_PORT` in `.env` to change).
* The React client will be available on its mapped port.

Run using the following command in your terminal:
```bash
docker compose up --build
```

### Running the React Native Mobile App
To start the React Native app using Expo, run the following in a separate terminal:
```bash
cd src/phoneApp
npm install
npx expo start
```

Once the Expo bundler starts, choose your testing environment:
**Physical Device:** Scan the QR code that appears in the terminal using the Expo Go app. Important: Ensure both your phone and the computer running the server are connected to the exact same Wi-Fi network.
**Android Emulator:** Press a in the terminal to launch the app on a running emulator (this assumes Expo Go is already installed on the emulator).