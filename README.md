# GiveByte

The best food delivery app!

# Overview
Our application is a full-stack food delivery platform simulating a Wolt-like experience. In this version of the project, the system is split into four main parts that work seamlessly together:

1. **The Mobile Client:** A React Native application providing a complete mobile user flow and interface, mirroring the functionality of the web app.
2. **The Web Client:** A dynamic Web application built with React, providing a complete user flow and interface for browsers.
3. **The Web Server:** Written in Node.js (Express) using MVC architecture. It provides a RESTful API and manages the food delivery data (users, restaurants, menus, orders) persistently using **MongoDB** via Mongoose.
4. **The Recommendation Server:** Written in C++. Currently, the integration is running behind the scenes: for example, when a user adds a product to their cart, the Node.js server registers this action as a "view" by sending a command over a TCP socket to the C++ server.

## Screenshots

### Web App Screenshots
Login and Registretion pages:
* ![Login Page](Example_of_usage/login.png)
* ![Register Page](Example_of_usage/register.png)

After login as a restaurant owner adding restaurants and products is available here: 
* ![](Example_of_usage/homepage_owner.png)
* ![](Example_of_usage/restaurant_management.png)
* ![](Example_of_usage/register_restaurant.png)
* ![](Example_of_usage/restaurant_menu_management.png)
* ![](Example_of_usage/add_menu_item.png)

After login as a customer browsing restaurants, placing orders and viewing the cart is available here:
* ![](Example_of_usage/homepage.png)
* ![](Example_of_usage/restaurant_menu.png)
* ![](Example_of_usage/order.png)

### Mobile App Screenshots
* Login Page: 
* Register Page: 
* Customer Homepage: 
* Restaurant Menu: 
* Order/Cart: 

There are many more small features that we have implemented in our project, such as editing user profiles, viewing order history, and more. We encourage you to explore the app to discover all the functionalities we have built!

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
* **Assignment 4:** Integration of the React Frontend, complete UI, and end-to-end functionality.
* **Assignment 5:** Addition of the React Native Mobile app, transition to persistent MongoDB storage, and full agile project management via Jira.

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

### Seed the Database

After `docker compose up`, the database is empty. To populate it with sample data (users, restaurants, and menu items), run:

```bash
cd src/web_server
npm run seed
```

This inserts sample restaurants, products, and two test users:
| Role | Username | Password |
|------|----------|----------|
| Customer | `john` | `John1234` |
| Admin | `admin` | `Admin1234` |