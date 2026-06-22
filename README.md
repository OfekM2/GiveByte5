# GiveByte

The best food delivery app!

## Overview
Our application is a full-stack food delivery platform simulating a Wolt-like experience. In this version of the project, the system is split into three main parts that work seamlessly together:

1. **The Frontend Client:** A dynamic Web application built with React, providing a complete user flow and interface.
2. **The Web Server:** Written in Node.js (Express) using MVC architecture. It provides a RESTful API and manages the food delivery data (users, restaurants, menus, orders) "in-memory" (data resets when the server restarts).
3. **The Recommendation Server:** Written in C++. Currently, the integration is running behind the scenes: for example, when a user adds a product to their cart, the Node.js server registers this action as a "view" by sending a command over a TCP socket to the C++ server.

## Screenshots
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

There are many more small features that we have implemented in our project, such as editing user profiles, viewing order history, and more. We encourage you to explore the app to discover all the functionalities we have built!

## How it works
Users interact with the system entirely through the **React Frontend**. There is no need to manually send HTTP requests or use tools like Postman—all core functionality (registering, logging in, browsing restaurants, adding items to the cart, and placing orders) is fully supported and executed via the UI. 

When a user browses the app, the React client communicates with the Web API. The Node.js server processes these requests and manages the background TCP connection to the C++ server without blocking the user's web experience. All three parts run simultaneously in isolated containers using Docker and docker-compose.

## Version Control and Branching
To ensure a clear separation between the assignments:
* **Assignment 2:** The TCP server, recommendation algorithm, and all the C++ code can be viewed here: https://github.com/RonGo201/GiveByte2
* **Assignment 3:** The Node.js Web Server and MVC architecture can be viewed here: https://github.com/OfekM2/GiveByte3
* **Assignment 4:** Integration of the React Frontend, complete UI, and end-to-end functionality is in this current repository.

## How to run

**Important Prerequisite:** Before running `docker-compose up`, make sure to assign a random string to the `JWT_SECRET` variable inside .env file. This step is necessary in order to keep the token secret as required.

Run the app using Docker:
* By default, the TCP server is on port `8080` (use `TCP_PORT` in `.env` to change).
* By default, the MVC Node.js server is on port `3000` (use `PORT` in `.env` to change).
* The React client will be available on its mapped port.

Run using the following command in your terminal:
```bash
docker compose up --build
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