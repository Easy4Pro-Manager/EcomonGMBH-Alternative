import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

const TO_EMAIL = process.env.TO_EMAIL
const FROM_EMAIL = process.env.FROM_EMAIL

/**
 * Validate and sanitize form data
 * @param {Object} body - Request body
 * @returns {Object} - Validated data and any validation errors
 */
const validateFormData = (body) => {
  const { name, email, subject, company, message, customSolution } = body

  const errors = {}
  const missing = {}

  if (!name?.trim()) {
    errors.name = 'Name is required'
    missing.name = true
  }

  if (!email?.trim()) {
    errors.email = 'Email is required'
    missing.email = true
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      errors.email = 'Please enter a valid email address'
    }
  }

  if (!subject?.trim()) {
    errors.subject = 'Subject is required'
    missing.subject = true
  }

  if (!message?.trim()) {
    errors.message = 'Message is required'
    missing.message = true
  }

  if (!TO_EMAIL) {
    missing.toEmailConfigured = false
    errors.server = 'Server email configuration missing'
  } else {
    missing.toEmailConfigured = true
  }

  if (!FROM_EMAIL) {
    missing.fromEmailConfigured = false
    errors.server = 'Server email configuration missing'
  } else {
    missing.fromEmailConfigured = true
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    missing,
    data: {
      name: name?.trim() || '',
      email: email?.trim() || '',
      subject: subject?.trim() || '',
      company: company?.trim() || '',
      message: message?.trim() || '',
      customSolution: Boolean(customSolution),
    },
  }
}

/**
 * Create email content from form data
 * @param {Object} data - Validated form data
 * @returns {Object} - SendGrid message object
 */
const createEmailMessage = (data) => {
  const { name, email, subject, company, message, customSolution } = data

  return {
    to: TO_EMAIL,
    from: FROM_EMAIL,
    subject: `New Contact Form: ${subject} from ${name}`,
    text: `
Name: ${name}
Email: ${email}
Company: ${company || 'N/A'}
Subject: ${subject}
Message: ${message}
---
Interested in Custom Solution: ${customSolution ? 'Yes' : 'No'}
    `.trim(),
    html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #3f51b5; border-bottom: 2px solid #3f51b5; padding-bottom: 10px;">
    New Contact Form Submission
  </h2>
  
  <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
    <p><strong>Company:</strong> ${company || 'N/A'}</p>
    <p><strong>Subject:</strong> ${subject}</p>
  </div>
  
  <div style="margin: 20px 0;">
    <p><strong>Message:</strong></p>
    <div style="background: white; padding: 15px; border-left: 4px solid #3f51b5; margin: 10px 0;">
      ${message.replace(/\n/g, '<br>')}
    </div>
  </div>
  
  <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
  
  <p><strong>Interested in Custom Solution:</strong> 
    <span style="color: ${customSolution ? '#28a745' : '#6c757d'}; font-weight: bold;">
      ${customSolution ? 'Yes' : 'No'}
    </span>
  </p>
  
  <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #6c757d; font-size: 12px;">
    <p>This email was sent from the contact form on your website.</p>
    <p>Submitted at: ${new Date().toLocaleString()}</p>
  </div>
</div>
    `,
  }
}

export default async function handler(req, res) {
  console.log('submit-contact-form function invoked!')
  console.log('Request method:', req.method)

  if (req.method !== 'POST') {
    return res.status(405).json({
      message: 'Method Not Allowed. Only POST requests are accepted.',
    })
  }

  const validation = validateFormData(req.body)

  console.log('Form validation result:', {
    isValid: validation.isValid,
    errors: validation.errors,
    missing: validation.missing,
  })

  if (!validation.isValid) {
    return res.status(400).json({
      message: 'Invalid form data',
      errors: validation.errors,
      missing: validation.missing,
    })
  }

  const emailMessage = createEmailMessage(validation.data)

  console.log('Sending email to:', TO_EMAIL)
  console.log('Email subject:', emailMessage.subject)

  try {
    const result = await sgMail.send(emailMessage)

    console.log('Email sent successfully:', result[0].statusCode)

    return res.status(200).json({
      message: 'Email sent successfully!',
      success: true,
    })
  } catch (error) {
    console.error('SendGrid Error:', error)

    const errorDetails = error.response?.body || { message: error.message }
    console.error('SendGrid Error Details:', errorDetails)

    let statusCode = 500
    let userMessage = 'Failed to send email. Please try again later.'

    if (error.code) {
      statusCode = error.code

      if (error.code === 400) {
        userMessage = 'Invalid email configuration. Please contact support.'
      } else if (error.code === 401) {
        userMessage = 'Email service authentication failed. Please contact support.'
      } else if (error.code === 403) {
        userMessage = 'Email service access denied. Please contact support.'
      }
    }

    return res.status(statusCode).json({
      message: userMessage,
      success: false,
      // Only include error details in development
      ...(process.env.NODE_ENV === 'development' && {
        error: errorDetails,
      }),
    })
  }
}
