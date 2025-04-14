// EmailJS Configuration
import emailjs from '@emailjs/browser';

// Get configuration from environment variables
export const EmailJSConfig = {
  SERVICE_ID: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_ft2zryt',
  TEMPLATE_ID: 'template_tz32eam', // Using the correct template ID from the user's EmailJS dashboard
  PUBLIC_KEY: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'GZukG0nAgSY69T0CM',
  RECIPIENT_EMAIL: process.env.NEXT_PUBLIC_EMAILJS_RECIPIENT_EMAIL || 'purkipanduu@gmail.com'
};

/**
 * Initialize EmailJS with your public key
 */
export const initEmailJS = () => {
  if (!EmailJSConfig.PUBLIC_KEY || EmailJSConfig.PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
    console.error('EmailJS: Public key is not configured correctly');
    throw new Error('EmailJS: Public key is not configured correctly');
  }
  
  try {
    emailjs.init(EmailJSConfig.PUBLIC_KEY);
    console.log('EmailJS initialized with public key');
  } catch (error) {
    console.error('Failed to initialize EmailJS:', error);
    throw error;
  }
};

/**
 * Send an email using EmailJS
 * @param {string} name - Sender's name
 * @param {string} phone - Sender's phone number
 * @param {string} email - Sender's email
 * @param {string} message - Message content
 * @returns {Promise} EmailJS send result
 */
export const sendContactEmail = async (name: string, phone: string, email: string, message: string) => {
  try {
    // Initialize EmailJS
    initEmailJS();
    
    console.log('Preparing email with service ID:', EmailJSConfig.SERVICE_ID);
    console.log('Using template ID:', EmailJSConfig.TEMPLATE_ID);
    
    // Prepare template parameters based on default EmailJS template
    const templateParams = {
      from_name: name,
      from_phone: phone,
      from_email: email, 
      message: message,
      reply_to: email,
      to_name: 'Blog Admin',
      to_email: EmailJSConfig.RECIPIENT_EMAIL
    };
    
    console.log('Sending email with parameters:', templateParams);
    
    // Send email directly with raw configuration
    return await emailjs.send(
      EmailJSConfig.SERVICE_ID,
      EmailJSConfig.TEMPLATE_ID,
      templateParams
    );
  } catch (error) {
    console.error('EmailJS Error:', error);
    throw error;
  }
}; 