import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

const TO_EMAIL = process.env.TO_EMAIL
const FROM_EMAIL = process.env.FROM_EMAIL

export default async function (req, res) {
  console.log('Enquiry form function invoked!')

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  const { name, email, company, industry, message } = req.body

  if (!name || !email || !company || !industry || !message) {
    return res.status(400).json({ message: 'Missing required fields for enquiry.' })
  }

  if (!TO_EMAIL || !FROM_EMAIL) {
    console.error('SERVER ERROR: SendGrid TO_EMAIL or FROM_EMAIL not configured.')
    return res.status(500).json({ message: 'Server email configuration error.' })
  }

  const emailSubject = `New Enquiry from Website: ${name} (${company})`
  const emailText = `
        Name: ${name}
        Email: ${email}
        Company: ${company}
        Industry: ${industry}
        Message: ${message}
    `
  const emailHtml = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Industry:</strong> ${industry}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
    `

  const msg = {
    to: TO_EMAIL,
    from: FROM_EMAIL,
    subject: emailSubject,
    text: emailText,
    html: emailHtml,
  }

  try {
    await sgMail.send(msg)
    console.log('Enquiry email sent successfully to SendGrid!')
    return res.status(200).json({ message: 'Enquiry sent successfully!' })
  } catch (error) {
    console.error('SendGrid Enquiry Email Error:', error.response ? error.response.body : error)
    return res.status(error.code || 500).json({
      message: 'Failed to send enquiry email.',
      error: error.response && error.response.body ? error.response.body : error.message,
    })
  }
}
