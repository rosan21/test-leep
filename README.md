# Leep Report Automation System

A comprehensive Node.js application designed to automate data reporting processes for educational institutions. This system provides analytics and automated report generation capabilities.

## 🚀 Features

- **Dashboard Analytics**: Real-time statistics for logins, posts, students, and sections
- **Assessment Management**: Comprehensive assessment tracking and reporting
- **School Management**: Multi-school support with filtering capabilities
- **Automated Reporting**: Streamlined data collection and report generation
- **Queue-based Processing**: RabbitMQ-powered asynchronous report and nine-box generation
- **Email Notifications**: Automatic report link delivery after successful generation
- **RESTful API**: Clean, documented API endpoints
- **Type-Safe**: Built with TypeScript for enhanced development experience

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (v16.x or higher)
- **pnpm** (v9.x or higher) - Recommended package manager
- **Git**
- **Docker**
- **Database** - MySQL

## 🛠️ Installation & Setup

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd <project-name>
```

### Step 2: Install Dependencies

```bash
pnpm install
```

### Step 3: Environment Configuration

1. Create a `.env` file in the root directory:

   ```bash
   cp .env.example .env
   ```

2. Configure your environment variables in `.env`.

### Step 4: Start the Application

#### Development Mode

```bash
pnpm dev
```

#### Production Mode

```bash
pnpm build
pnpm start
```

The application will be available at `http://localhost:8009/api`

## 🐳 Docker Setup (Alternative)

If you prefer using Docker:

### Step 1: Build and Run with Docker Compose

```bash
docker-compose up --build
```

### Step 2: Access the Application

The application will be available at `http://localhost:8009/api`

## 🔧 Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start development server with hot reload |
| `pnpm build` | Build the application for production |
| `pnpm start` | Start production server |
| `pnpm eslint` | Run ESLint for code quality checks |
| `pnpm prettier` | Run Prettier |
| `pnpm test` | Run test suite |

## 📚 API Documentation

The API documentation can be found in swagger in endpoint: <http://localhost:8009/api/docs>

<!-- ## 🧪 Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```
-->

## 🔒 Security Considerations

- Always use environment variables for sensitive data
- Implement proper authentication and authorization
- Use HTTPS in production
- Regularly update dependencies
- Implement rate limiting
- Validate and sanitize all inputs

## 🆘 Troubleshooting

### Common Issues

**Database Connection Issues:**

- Verify database credentials in `.env`
- Ensure database server is running

**Port Already in Use:**

```bash
# Find process using port 8009
lsof -i :8009

# Kill the process
kill -9 <PID>
```

**Module Not Found Errors:**

```bash
# Clear local dependencies and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## 📞 Support

For support and questions:

- Contact the development team
- Check the documentation wiki
