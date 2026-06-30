# GiveByte System Demonstration

This wiki provides a complete demonstration of the GiveByte system, showcasing the structured process of compiling and running the entire environment using `docker-compose`, as well as the main usage flows across the different clients.

## 1. Bringing Up the Entire Environment

The system consists of several components (Web Server, C++ Recommendation Server, MongoDB database, and the Web Client) that are orchestrated together using Docker.

To compile all the necessary code and run all servers and applications together, we use Docker Compose.

**Step 1:** Ensure you have configured the `.env` file with a `JWT_SECRET`.
**Step 2:** Run the following command in the root directory of the project:
```bash
docker-compose up --build
```

**Step 3:** To run the React Native mobile application, open a separate terminal and execute:
```bash
cd src/phoneApp
npm install
npx expo start
```

**Step 4:** Once the Expo bundler starts, choose your testing environment:
**Physical Device:** Scan the QR code that appears in the terminal using the Expo Go app. Important: Ensure both your phone and the computer running the server are connected to the exact same Wi-Fi network.
**Android Emulator:** Press a in the terminal to launch the app on a running emulator (this assumes Expo Go is already installed on the emulator).

*(You can also seed the database with sample data by running `npm run seed` in the `src/web_server` directory).*

![Commands](photos_app/commands.png)

---

## 2. Mobile App Usage Demonstration

### Authentication

New users can register for an account, while existing users can securely log in. 
![Registration Screen](photos_app/register.jpg)

### 🏪 Restaurant Owner Flow

Restaurant owners have full control over their establishments, including creating, editing, and deleting restaurants and menu items.

**Owner Dashboard:**
The home screen for a restaurant owner displays their managed restaurants and quick actions.
![Owner Home](photos_app/owner-home.jpg)

**Creating and Editing a Restaurant:**
Owners can easily register a new restaurant or edit the details of an existing one.
![Add Restaurant](photos_app/add-restaurant.jpg)
![Restaurant Management](photos_app/restaurant.jpg)

**Menu & Dish Management:**
Within a restaurant, owners can create new dishes, edit their details, or delete them from the menu.
![Add Menu Item](photos_app/add-menu.jpg)

### 🍔 Customer Flow

Customers can browse available restaurants, view menus, add dishes to their cart, and track their orders.

**Customer Dashboard:**
The customer home screen presents a variety of restaurants to choose from.
![Customer Home](photos_app/home.jpg)

**Browsing a Restaurant's Menu:**
Customers can enter a restaurant's page to view all available dishes and add them to their order.
![Restaurant Menu](photos_app/restaurant-user.jpg)

**Cart and Order Creation:**
The cart allows customers to review their selected dishes and proceed to place the final order.
![Cart & Checkout](photos_app/cart.jpg)

**Order History:**
Customers can view their order history to see past purchases.
![Order History](photos_app/order-history.jpg)

---

## 3. Web App Usage Demonstration

### Authentication

The web client provides a smooth login and registration experience for all users.
![Login Page](photos_web/login.png)
![Register Page](photos_web/register.png)

### 🏪 Restaurant Owner Flow

The web interface offers a comprehensive dashboard for restaurant owners.

**Owner Dashboard:**
A wide view of all restaurants managed by the owner.
![Owner Home](photos_web/homepage_owner.png)

**Registering a Restaurant:**
Registering a new establishment in the system.
![Register Restaurant](photos_web/register_restaurant.png)

**Restaurant Management:**
Updating restaurant details and settings.
![Restaurant Management](photos_web/restaurant_management.png)

**Menu & Dish Management:**
Managing the restaurant's menu items.
![Restaurant Menu Management](photos_web/restaurant_menu_management.png)
![Adding Product](photos_web/adding_product.png)
![Add Menu Item](photos_web/add_menu_item.png)

### 🍔 Customer Flow

Customers can easily find restaurants and order food through the web application.

**Customer Dashboard:**
Browsing available restaurants on the home page.
![Customer Home](photos_web/homepage.png)

**Browsing a Restaurant's Menu:**
Viewing dishes and adding them to the cart.
![Restaurant Menu](photos_web/restaurant_menu.png)

**Cart and Order Creation:**
Reviewing the cart and completing the order.
![Order & Checkout](photos_web/order.png)
