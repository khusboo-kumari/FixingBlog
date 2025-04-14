# Sanity AI Blog

A modern blog platform built with Next.js, Tailwind CSS, and Sanity CMS.

## Setting Up EmailJS for Contact Form

The contact form uses EmailJS to send emails. Follow these steps to set up EmailJS:

1. **Create an EmailJS account**:
   - Go to [EmailJS](https://www.emailjs.com/) and sign up for a free account
   - Verify your email address

2. **Create an Email Service**:
   - In your EmailJS dashboard, go to "Email Services"
   - Click "Add New Service"
   - Choose your email provider (Gmail, Outlook, etc.)
   - Follow the steps to connect your email account
   - Name your service `service_blog` or update the SERVICE_ID in ContactForm.tsx

3. **Create an Email Template**:
   - Go to "Email Templates" in your dashboard
   - Click "Create New Template"
   - Design your template with the following variables:
     - `to_name`: The recipient's name
     - `to_email`: Your email address
     - `from_name`: The sender's name
     - `from_email`: The sender's email address
     - `message`: The sender's message
     - `reply_to`: The sender's email address for replies
   - Save the template as `template_contact` or update the TEMPLATE_ID in ContactForm.tsx

4. **Get your Public Key**:
   - Go to "Account" > "API Keys"
   - Copy your Public Key
   - Update the PUBLIC_KEY constant in `src/components/ContactForm.tsx`

5. **Test your integration**:
   - Start your development server with `npm run dev`
   - Open your website and test the contact form
   - Check your email to confirm that emails are being sent correctly

## Running the application

```
npm install
npm run dev
```

## Building for production

```
npm run build
npm start
```

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
