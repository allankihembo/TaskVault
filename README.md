🛡️ Task Vault Pro



A modern, full-stack Task Management application built with a focus on clean architecture and professional UI/UX. This project demonstrates a complete CRUD (Create, Read, Update, Delete) workflow using a Node.js backend and a MySQL database.



🚀 Features



Full CRUD Functionality: Add, view, complete, and delete tasks.



Real-time Filtering: Filter tasks by status (All, Pending, Completed).



Instant Search: Find specific tasks using the integrated search bar.



Responsive Design: Styled with Tailwind CSS for a sleek, mobile-friendly interface.



Robust Backend: Powered by Express.js and MySQL.



🛠️ Tech Stack



Frontend: HTML5, JavaScript (ES6+), Tailwind CSS



Backend: Node.js, Express.js



Database: MySQL



Version Control: Git \& GitHub



📋 Prerequisites



Before running this project, ensure you have the following installed:



Node.js



MySQL Server



⚙️ Setup Instructions



Database Setup:



Create a database named task\_db.



Run the following SQL command to create the table:



CREATE TABLE tasks (

&#x20;   id INT AUTO\_INCREMENT PRIMARY KEY,

&#x20;   title VARCHAR(255) NOT NULL,

&#x20;   status ENUM('pending', 'completed') DEFAULT 'pending'

);





Server Configuration:



Open server/app.js.



Update the password field in the database connection settings to match your MySQL password.



Install Dependencies:



npm install





Run the Application:



Start the server: node server/app.js



Open public/index.html in your browser.



🤝 Contributing



This is a personal learning project. Feel free to fork it and add your own features!



Created by allankihembo

