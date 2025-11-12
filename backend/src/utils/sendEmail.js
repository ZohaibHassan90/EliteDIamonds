const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // Create transporter
  let transporter;

  if (process.env.NODE_ENV === 'production') {
    // Production email service (SendGrid, Gmail, etc.)
    transporter = nodemailer.createTransporter({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  } else {
    // Development - use Ethereal Email (fake SMTP service)
    const testAccount = await nodemailer.createTestAccount();
    
    transporter = nodemailer.createTransporter({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
  }

  // Email templates
  const getEmailTemplate = (template, data) => {
    switch (template) {
      case 'emailVerification':
        return {
          subject: 'Welcome to Zinwari - Verify Your Email',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #333; margin: 0;">Welcome to Zinwari</h1>
                <p style="color: #666; margin: 10px 0;">Luxury Jewelry Collection</p>
              </div>
              
              <div style="background: #f9f9f9; padding: 30px; border-radius: 10px; margin-bottom: 30px;">
                <h2 style="color: #333; margin-top: 0;">Hello ${data.firstName}!</h2>
                <p style="color: #666; line-height: 1.6;">
                  Thank you for joining Zinwari! We're excited to have you as part of our jewelry community.
                </p>
                <p style="color: #666; line-height: 1.6;">
                  To complete your registration and start exploring our exquisite collection, please verify your email address by clicking the button below:
                </p>
                
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${data.verificationUrl}" 
                     style="background: #333; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                    Verify Email Address
                  </a>
                </div>
                
                <p style="color: #666; font-size: 14px;">
                  If the button doesn't work, you can also copy and paste this link into your browser:
                  <br>
                  <a href="${data.verificationUrl}" style="color: #333;">${data.verificationUrl}</a>
                </p>
              </div>
              
              <div style="text-align: center; color: #999; font-size: 14px;">
                <p>If you didn't create an account with Zinwari, please ignore this email.</p>
                <p>&copy; ${new Date().getFullYear()} Zinwari. All rights reserved.</p>
              </div>
            </div>
          `
        };

      case 'passwordReset':
        return {
          subject: 'Password Reset Request - Zinwari',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #333; margin: 0;">Zinwari</h1>
                <p style="color: #666; margin: 10px 0;">Password Reset Request</p>
              </div>
              
              <div style="background: #f9f9f9; padding: 30px; border-radius: 10px; margin-bottom: 30px;">
                <h2 style="color: #333; margin-top: 0;">Hello ${data.firstName}!</h2>
                <p style="color: #666; line-height: 1.6;">
                  We received a request to reset your password for your Zinwari account.
                </p>
                <p style="color: #666; line-height: 1.6;">
                  Click the button below to reset your password. This link will expire in ${data.expiryTime}.
                </p>
                
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${data.resetUrl}" 
                     style="background: #333; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                    Reset Password
                  </a>
                </div>
                
                <p style="color: #666; font-size: 14px;">
                  If the button doesn't work, you can also copy and paste this link into your browser:
                  <br>
                  <a href="${data.resetUrl}" style="color: #333;">${data.resetUrl}</a>
                </p>
              </div>
              
              <div style="text-align: center; color: #999; font-size: 14px;">
                <p>If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
                <p>&copy; ${new Date().getFullYear()} Zinwari. All rights reserved.</p>
              </div>
            </div>
          `
        };

      case 'orderConfirmation':
        return {
          subject: `Order Confirmation #${data.orderNumber} - Zinwari`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #333; margin: 0;">Order Confirmed!</h1>
                <p style="color: #666; margin: 10px 0;">Thank you for your purchase</p>
              </div>
              
              <div style="background: #f9f9f9; padding: 30px; border-radius: 10px; margin-bottom: 30px;">
                <h2 style="color: #333; margin-top: 0;">Hello ${data.customerName}!</h2>
                <p style="color: #666; line-height: 1.6;">
                  Your order has been confirmed and is being processed. Here are your order details:
                </p>
                
                <div style="background: white; padding: 20px; border-radius: 5px; margin: 20px 0;">
                  <h3 style="margin-top: 0; color: #333;">Order #${data.orderNumber}</h3>
                  <p><strong>Order Date:</strong> ${data.orderDate}</p>
                  <p><strong>Total Amount:</strong> ${data.totalAmount}</p>
                  <p><strong>Payment Method:</strong> ${data.paymentMethod}</p>
                </div>
                
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${data.orderUrl}" 
                     style="background: #333; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                    View Order Details
                  </a>
                </div>
              </div>
              
              <div style="text-align: center; color: #999; font-size: 14px;">
                <p>We'll send you another email when your order ships.</p>
                <p>&copy; ${new Date().getFullYear()} Zinwari. All rights reserved.</p>
              </div>
            </div>
          `
        };

      default:
        return {
          subject: options.subject || 'Zinwari Notification',
          html: options.html || options.message || 'No content provided'
        };
    }
  };

  // Get template content
  const emailContent = options.template 
    ? getEmailTemplate(options.template, options.data || {})
    : { subject: options.subject, html: options.html || options.message };

  // Message options
  const message = {
    from: `Zinwari <${process.env.EMAIL_USER || 'noreply@zinwari.com'}>`,
    to: options.email,
    subject: emailContent.subject,
    html: emailContent.html
  };

  // Send email
  const info = await transporter.sendMail(message);

  // Log in development
  if (process.env.NODE_ENV === 'development') {
    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  }

  return info;
};

module.exports = sendEmail;
