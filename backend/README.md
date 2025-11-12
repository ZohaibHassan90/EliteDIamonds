# Zinwari Jewelry Backend API

A comprehensive Node.js/Express backend for the Zinwari jewelry e-commerce platform with MongoDB database, JWT authentication, and complete CRUD operations.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth for customers and admins
- **Product Management**: Complete CRUD operations with image upload
- **Order Processing**: Full order lifecycle with payment integration
- **Customer Management**: User profiles, addresses, and preferences
- **Analytics & Reporting**: Sales, product, and customer analytics
- **Email Notifications**: Automated emails for orders, registration, etc.
- **File Upload**: Image upload with Cloudinary integration
- **API Documentation**: Comprehensive Swagger documentation
- **Security**: Helmet, CORS, rate limiting, input validation
- **Error Handling**: Centralized error handling with detailed responses

## 📋 Prerequisites

Before running the backend, make sure you have:

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **npm** or **yarn** package manager

## 🛠 Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd zinwari/backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/zinwari_jewelry
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=30d
   
   # Cloudinary Configuration (for image uploads)
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   
   # Email Configuration
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   
   # Stripe Configuration
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   
   # Admin Configuration
   ADMIN_EMAIL=admin@zinwari.com
   ADMIN_PASSWORD=admin123
   
   # Frontend URLs
   FRONTEND_URL=http://localhost:3000
   ADMIN_URL=http://localhost:3001
   ```

4. **Set up MongoDB**:
   
   **Option A: Local MongoDB**
   - Install MongoDB locally
   - Start MongoDB service
   - Use connection string: `mongodb://localhost:27017/zinwari_jewelry`
   
   **Option B: MongoDB Atlas (Cloud)**
   - Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a new cluster
   - Get your connection string and update `MONGODB_URI` in `.env`

## 🚀 Running the Application

1. **Development mode** (with auto-restart):
   ```bash
   npm run dev
   ```

2. **Production mode**:
   ```bash
   npm start
   ```

The server will start on `http://localhost:5000` (or the port specified in your `.env` file).

## 📚 API Documentation

Once the server is running, you can access the interactive API documentation at:
- **Swagger UI**: `http://localhost:5000/api-docs`
- **Health Check**: `http://localhost:5000/health`

## 🔐 Default Admin Account

The system automatically creates a default admin account on first startup:
- **Email**: `admin@zinwari.com` (or value from `ADMIN_EMAIL`)
- **Password**: `admin123` (or value from `ADMIN_PASSWORD`)

⚠️ **Important**: Change the default password after first login!

## 🛣 API Endpoints

### Authentication
- `POST /api/auth/register` - Customer registration
- `POST /api/auth/login` - Customer login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/me` - Update user profile
- `PUT /api/auth/update-password` - Change password
- `POST /api/auth/forgot-password` - Request password reset
- `PUT /api/auth/reset-password/:token` - Reset password
- `POST /api/auth/logout` - Logout

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (Admin only)
- `PUT /api/categories/:id` - Update category (Admin only)
- `DELETE /api/categories/:id` - Delete category (Admin only)

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status (Admin only)

### File Upload
- `POST /api/upload/image` - Upload single image
- `POST /api/upload/images` - Upload multiple images

### Analytics (Admin only)
- `GET /api/analytics/sales` - Sales analytics
- `GET /api/analytics/products` - Product analytics
- `GET /api/analytics/customers` - Customer analytics

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | MongoDB connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_EXPIRE` | JWT expiration time | `30d` |
| `CLOUDINARY_*` | Cloudinary config for image upload | Optional |
| `EMAIL_*` | Email service configuration | Optional |
| `STRIPE_*` | Stripe payment configuration | Optional |

### Database Models

The application uses the following main models:
- **User**: Customer and admin accounts
- **Product**: Jewelry products with specifications
- **Category**: Product categories and subcategories
- **Order**: Customer orders with items and billing info

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 🚀 Deployment

### Production Checklist

1. **Environment Variables**: Update all production values in `.env`
2. **Database**: Set up production MongoDB instance
3. **Security**: Change default admin password
4. **SSL**: Enable HTTPS in production
5. **Monitoring**: Set up logging and monitoring
6. **Backups**: Configure database backups

### Deploy to Heroku

1. Install Heroku CLI
2. Create Heroku app: `heroku create zinwari-api`
3. Set environment variables: `heroku config:set MONGODB_URI=...`
4. Deploy: `git push heroku main`

### Deploy to Railway/Render

1. Connect your repository
2. Set environment variables in the dashboard
3. Deploy automatically on git push

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Email: admin@zinwari.com
- Documentation: `http://localhost:5000/api-docs`
- Health Check: `http://localhost:5000/health`

---

**Happy Coding! 💎✨**
