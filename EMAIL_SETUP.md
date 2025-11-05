# Email Setup for Contact Form

The contact form now uses EmailJS to send emails directly to your inbox. Follow these steps to set it up:

## 1. Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## 2. Set Up Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your chosen provider
5. Name your service (e.g., "portfolio_contact")

## 3. Create Email Template

1. Go to "Email Templates" in your EmailJS dashboard
2. Click "Create New Template"
3. Use this template structure:

```html
Subject: New Contact Form Message from {{from_name}}

Name: {{from_name}}
Email: {{from_email}}
Company: {{company}}
Message: {{message}}

Sent at: {{timestamp}}
```

4. Save the template and note the template ID

## 4. Get Your Configuration

1. Go to your EmailJS dashboard
2. Find your:
   - **Service ID**: Listed in "Email Services"
   - **Template ID**: Listed in "Email Templates"
   - **Public Key**: Found in "Account" → "General"

## 5. Update Environment Variables

Replace the placeholder values in your `.env` file:

```
VITE_EMAILJS_SERVICE_ID=your_actual_service_id
VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id
VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
```

## 6. Test the Form

1. Restart your development server: `npm run dev`
2. Go to the contact page
3. Fill out the form and submit
4. Check your email inbox

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- 2MB storage
- Basic templates

This should be sufficient for a portfolio contact form.

## Troubleshooting

- **Emails not sending**: Check your EmailJS dashboard for error logs
- **Wrong email address**: Make sure the template has the correct recipient
- **Service not working**: Verify your email provider connection in EmailJS