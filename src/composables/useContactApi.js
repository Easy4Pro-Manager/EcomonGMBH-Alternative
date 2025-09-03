/**
 * Contact form submission service
 */

const API_ENDPOINTS = {
  development: '/api/submit-contact-form',
  production: '/api/submit-contact-form',
}

/**
 * Validate form data before submission
 * @param {Object} formData - The form data to validate
 * @throws {Error} - Throws error if validation fails
 */
const validateFormData = (formData) => {
  const required = ['name', 'email', 'subject', 'message']
  const missing = required.filter((field) => !formData[field]?.trim())

  if (missing.length > 0) {
    throw new Error(`Missing required fields: ${missing.join(', ')}`)
  }

  // Basic email validation
  const emailRegex = /.+@.+\..+/
  if (!emailRegex.test(formData.email)) {
    throw new Error('Please enter a valid email address')
  }
}

/**
 * Parse error response from API
 * @param {Response} response - Fetch response object
 * @returns {Promise<string>} - User-friendly error message
 */
const parseErrorResponse = async (response) => {
  try {
    const errorData = await response.json()

    if (response.status === 400 && errorData.missing) {
      const missingFields = Object.entries(errorData.missing)
        .filter(
          ([key, value]) =>
            value === true && key !== 'toEmailConfigured' && key !== 'fromEmailConfigured',
        )
        .map(([key]) => key)

      if (missingFields.length > 0) {
        return `Please fill in the following fields: ${missingFields.join(', ')}`
      }

      if (!errorData.missing.toEmailConfigured || !errorData.missing.fromEmailConfigured) {
        return 'Server configuration error. Please contact support.'
      }
    }

    if (response.status >= 500 && errorData.error) {
      console.error('SendGrid error details:', errorData.error)
      return 'There was an issue sending your message. Please try again later or contact us directly.'
    }

    return errorData.message || `Server error (${response.status}). Please try again.`
  } catch (jsonError) {
    console.error('Error parsing error response:', jsonError)

    switch (response.status) {
      case 400:
        return 'Invalid form data. Please check your inputs and try again.'
      case 405:
        return 'Method not allowed. Please refresh the page and try again.'
      case 500:
        return 'Server error. Please try again later.'
      default:
        return `Server returned ${response.status}: ${response.statusText}`
    }
  }
}

/**
 * Submit contact form data to the server
 * @param {Object} formData - The form data to submit
 * @returns {Promise<Object>} - Response data
 * @throws {Error} - Throws error with user-friendly message
 */
export const submitContactForm = async (formData) => {
  validateFormData(formData)

  const apiUrl = API_ENDPOINTS[process.env.NODE_ENV] || API_ENDPOINTS.production

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name?.trim(),
        email: formData.email?.trim(),
        subject: formData.subject?.trim(),
        company: formData.company?.trim() || '',
        message: formData.message?.trim(),
        customSolution: Boolean(formData.customSolution),
      }),
    })

    if (!response.ok) {
      const errorMessage = await parseErrorResponse(response)
      throw new Error(errorMessage)
    }

    const result = await response.json()
    return result
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error. Please check your internet connection and try again.')
    }

    throw error
  }
}
