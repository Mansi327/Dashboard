# Dashboard App Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)

## Database Setup

### Option 1: Using MySQL Command Line
1. Install MySQL if not already installed
2. Start MySQL service
3. Run the database setup script:
   ```bash
   mysql -u root -p < Backend/database_setup.sql
   ```

### Option 2: Using MySQL Workbench
1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open and run the `Backend/database_setup.sql` file

### Option 3: Using phpMyAdmin
1. Open phpMyAdmin in your browser
2. Create a new database called `dashboard_app`
3. Import the `Backend/database_setup.sql` file

## Environment Configuration

Update the `.env` file in the Backend directory with your actual MySQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_actual_mysql_password
DB_NAME=dashboard_app
JWT_SECRET=supersecretkey
```

## Running the Application

### Backend
```bash
cd Backend
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Troubleshooting

### 500 Error
- Check if MySQL is running
- Verify database credentials in `.env`
- Ensure database and tables exist

### 404 Error
- Check if backend server is running on port 5000
- Verify API routes are properly configured

### Database Connection Issues
- Make sure MySQL service is running
- Check if the database `dashboard_app` exists
- Verify user permissions for the database






