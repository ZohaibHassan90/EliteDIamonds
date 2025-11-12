const User = require('../models/User');

const createDefaultAdmin = async () => {
  try {
    // Check if admin already exists
    const adminExists = await User.findOne({ 
      email: process.env.ADMIN_EMAIL || 'admin@zinwari.com',
      role: 'admin' 
    });

    if (adminExists) {
      console.log('✅ Default admin user already exists');
      return;
    }

    // Create default admin user
    const adminUser = await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: process.env.ADMIN_EMAIL || 'admin@zinwari.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin',
      isActive: true,
      isEmailVerified: true,
      permissions: [
        'products.read', 'products.write', 'products.delete',
        'orders.read', 'orders.write', 'orders.delete',
        'customers.read', 'customers.write', 'customers.delete',
        'analytics.read', 'settings.read', 'settings.write'
      ]
    });

    console.log('✅ Default admin user created successfully');
    console.log(`📧 Admin Email: ${adminUser.email}`);
    console.log(`🔑 Admin Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    console.log('⚠️  Please change the default password after first login!');

  } catch (error) {
    console.error('❌ Error creating default admin user:', error.message);
  }
};

module.exports = createDefaultAdmin;
