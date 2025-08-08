# Docker Setup & Startup

**Prerequisites:** Docker Desktop installed and running

1. **Clone and navigate to project:**

   ```bash
   git clone <repository-url>
   cd fullstack-employee-store
   ```

2. **Start the application:**

   ```bash
   docker-compose up -d
   ```

3. **Access the application:**

   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000
   - Database: localhost:3307 (external access)

4. **Stop the application:**
   ```bash
   docker-compose down
   ```

For detailed Docker commands and troubleshooting, see [DOCKER_GUIDE.md](./DOCKER_GUIDE.md).

## Test Logins:

1. Email: test1@gmail.com | Password: abc123
2. Email: test2@gmail.com | Password: def456

Certain features require the user to be logged in to access, this includes:

1. Accessing Profile Page
2. Using the Shopping Cart (+ Checkout)
3. Creating Reviews for Products (on product details page - accessed through special deals)

Note: Post and Review refer to the same thing.
