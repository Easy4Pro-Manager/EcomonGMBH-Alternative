import jwt from 'jsonwebtoken'

/**
 * Verifies the JWT from the Authorization header.
 * @param {import('next').NextApiRequest} req - The Next.js API request object.
 * @returns {Promise<object>} - A promise that resolves with the decoded token payload if valid.
 * @throws {Error} - Throws an error if the token is missing, invalid, or expired.
 */
export function verifyToken(req) {
  return new Promise((resolve, reject) => {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      const error = new Error('Unauthorized: No token provided or malformed header.')
      error.statusCode = 401
      return reject(error)
    }

    const token = authHeader.split(' ')[1]
    const secretKey = process.env.JWT_SECRET

    if (!secretKey) {
      const error = new Error('Server Configuration Error: JWT Secret is not configured.')
      error.statusCode = 500
      return reject(error)
    }

    jwt.verify(token, secretKey, (err, decoded) => {
      if (err) {
        let message = 'Unauthorized: Invalid token.'
        if (err.name === 'TokenExpiredError') {
          message = 'Unauthorized: Token has expired.'
        }
        const error = new Error(message)
        error.statusCode = 401
        return reject(error)
      }

      resolve(decoded)
    })
  })
}
