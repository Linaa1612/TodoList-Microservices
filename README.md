# Microservice-TODO

A Todo List application developed to learn, understand, and practice **Microservices Architecture** and modern backend technologies.

## 🎯 Project Objective

The main objective of this project is to understand how a microservices-based application works by building a system composed of independent services, each responsible for a specific functionality.

The project focuses on service separation, API communication, authentication, database independence, containerization, and clean code principles.

## 🏗️ Architecture Overview

The application follows a microservices architecture composed of the following components:

### 1. Frontend – React

- Provides the user interface.
- Communicates with the backend through the API Gateway.
- Handles user interactions and Todo management.

### 2. Authentication Service – Symfony

- Handles user registration and authentication.
- Generates JWT (JSON Web Tokens).
- Uses MySQL as its database.
- Signs JWT tokens using a private RSA key.

### 3. Todo Service – .NET

- Handles Todo creation, reading, updating, and deletion (CRUD).
- Uses PostgreSQL as its database.
- Manages Todo-related business logic.

### 4. API Gateway – Nginx

- Acts as the single entry point for all frontend requests.
- Works as a Web Server and Reverse Proxy.
- Routes requests to the appropriate microservice.
- Centralizes CORS configuration.
- Verifies JWT tokens using the public RSA key.


## 🛠️ Technologies

| Component                   | Technology         |
| --------------------------- | ------------------ |
| Frontend                    | React              |
| Authentication Backend      | Symfony            |
| Todo Backend                | .NET               |
| API Gateway                 | Nginx              |
| Authentication              | JWT + RSA          |
| Authentication Database     | MySQL              |
| Todo Database               | PostgreSQL         |
| Containerization            | Docker             |
| Container Management        | Docker Desktop     |
| .NET Development            | Visual Studio      |
| Symfony & React Development | Visual Studio Code |

## 🐳 Docker Architecture

All application services will be containerized using Docker.

The containers will communicate through a shared Docker network, allowing services to communicate internally without depending on their public host ports.

Each microservice will have its own database:

- Symfony → MySQL
- .NET → PostgreSQL

## 🔐 Authentication Flow

1. The user sends login credentials through React.
2. Nginx forwards the authentication request to Symfony.
3. Symfony validates the credentials.
4. Symfony generates a JWT and signs it using its private RSA key.
5. The frontend receives the JWT.
6. For protected requests, the frontend sends the JWT to the API Gateway.
7. Nginx verifies the token using the public RSA key.
8. If the token is valid, the request is forwarded to the appropriate microservice.

## 🧱 Software Design Principles

The project aims to follow the **SOLID principles** to ensure clean, modular, maintainable, and scalable code.

- **S** – Single Responsibility Principle
- **O** – Open/Closed Principle
- **L** – Liskov Substitution Principle
- **I** – Interface Segregation Principle
- **D** – Dependency Inversion Principle

## 📚 Learning Goals

Through this project, I aim to understand and practice:

- Microservices Architecture
- Service independence and separation of responsibilities
- API Gateway and Reverse Proxy
- REST API communication
- JWT Authentication and RSA encryption/signatures
- Database separation
- Docker and Docker Networking
- Nginx configuration
- CORS management
- SOLID Principles

## 🚧 Project Status

**In Development** – This project is being built step by step as a practical learning experience.

---

*This project is created for educational purposes to explore microservices architecture and modern software development practices.*
