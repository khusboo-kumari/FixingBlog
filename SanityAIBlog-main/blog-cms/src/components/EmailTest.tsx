

'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { EmailJSConfig } from '@/lib/emailjs';

export default function EmailTest() {
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState('');
  
  const sendTestEmail = async () => {
    try {
      setStatus('sending');
      
      // Log configuration
      console.log('EmailJS Config:', {
        serviceId: EmailJSConfig.SERVICE_ID,
        templateId: EmailJSConfig.TEMPLATE_ID,
        publicKey: EmailJSConfig.PUBLIC_KEY,
        recipient: EmailJSConfig.RECIPIENT_EMAIL
      });
      
      // Initialize EmailJS directly
      emailjs.init(EmailJSConfig.PUBLIC_KEY);
      
      // Send a test email directly
      const response = await emailjs.send(
        EmailJSConfig.SERVICE_ID,
        EmailJSConfig.TEMPLATE_ID,
        {
          to_name: 'Blog Admin',
          to_email: EmailJSConfig.RECIPIENT_EMAIL,
          from_name: 'Test User',
          from_email: 'test@example.com',
          message: 'This is a test message from the EmailTest component',
          reply_to: 'test@example.com'
        }
      );
      
      setResult(JSON.stringify(response, null, 2));
      setStatus('success');
      console.log('Email sent successfully:', response);
    } catch (error) {
      console.error('Error sending test email:', error);
      setResult(typeof error === 'object' ? JSON.stringify(error, null, 2) : String(error));
      setStatus('error');
    }
  };
  
  return (
    <div className="p-4 bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-bold mb-4">EmailJS Test</h2>
      
      <div className="mb-4">
        <button
          onClick={sendTestEmail}
          disabled={status === 'sending'}
          className={`px-4 py-2 rounded ${
            status === 'sending' 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          {status === 'sending' ? 'Sending...' : 'Send Test Email'}
        </button>
      </div>
      
      {status !== 'idle' && (
        <div className={`p-4 rounded ${
          status === 'success' ? 'bg-green-100 text-green-800' : 
          status === 'error' ? 'bg-red-100 text-red-800' : 
          'bg-gray-100'
        }`}>
          <h3 className="font-bold mb-2">
            {status === 'success' ? '✅ Email Sent Successfully' : 
             status === 'error' ? '❌ Error Sending Email' : 
             '⏳ Sending...'}
          </h3>
          
          {result && (
            <pre className="mt-2 p-2 bg-black/10 rounded whitespace-pre-wrap text-sm overflow-auto">
              {result}
            </pre>
          )}
        </div>
      )}
      
      <div className="mt-4">
        <h3 className="font-bold mb-2">Current Configuration:</h3>
        <pre className="p-2 bg-gray-100 rounded whitespace-pre-wrap text-sm overflow-auto">
          {JSON.stringify({
            serviceId: EmailJSConfig.SERVICE_ID,
            templateId: EmailJSConfig.TEMPLATE_ID,
            publicKeyPreview: EmailJSConfig.PUBLIC_KEY ? 
              `${EmailJSConfig.PUBLIC_KEY.substring(0, 4)}...${EmailJSConfig.PUBLIC_KEY.substring(EmailJSConfig.PUBLIC_KEY.length - 4)}` : 
              'Not set',
            recipient: EmailJSConfig.RECIPIENT_EMAIL
          }, null, 2)}
        </pre>
      </div>
    </div>
  );
} 