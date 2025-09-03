import { createClient } from 'redis'

const REDIS_CLIENT_SYMBOL = Symbol.for('app.redis.singleton.client')
const REDIS_PROMISE_SYMBOL = Symbol.for('app.redis.singleton.promise')

const globalWithRedis = globalThis

// Mock Redis client for build environments
const mockRedisClient = {
  isOpen: true,
  get: async () => null,
  set: async () => 'OK',
  del: async () => 1,
  exists: async () => 0,
  keys: async () => [],
  disconnect: async () => {},
}

async function getRedisClient() {
  // Return mock client if no Redis URL is provided (build environment)
  if (!process.env.REDIS_URL) {
    console.log('[Redis] No REDIS_URL found - using mock client for build environment')
    return mockRedisClient
  }

  if (globalWithRedis[REDIS_CLIENT_SYMBOL] && globalWithRedis[REDIS_CLIENT_SYMBOL].isOpen) {
    return globalWithRedis[REDIS_CLIENT_SYMBOL]
  }

  if (globalWithRedis[REDIS_PROMISE_SYMBOL]) {
    return globalWithRedis[REDIS_PROMISE_SYMBOL]
  }

  console.log('[Redis] No active client or promise found. Creating and storing a new one globally.')

  globalWithRedis[REDIS_PROMISE_SYMBOL] = createClient({
    url: process.env.REDIS_URL,
  })
    .on('error', (err) => console.error('[Redis] Client Error:', err))
    .connect()
    .then((client) => {
      console.log('[Redis] Global connection successful. Client is ready.')
      globalWithRedis[REDIS_CLIENT_SYMBOL] = client
      globalWithRedis[REDIS_PROMISE_SYMBOL] = null
      return client
    })
    .catch((err) => {
      console.error('[Redis] Global connection failed.', err)
      globalWithRedis[REDIS_PROMISE_SYMBOL] = null
      globalWithRedis[REDIS_CLIENT_SYMBOL] = null
      throw err
    })

  return globalWithRedis[REDIS_PROMISE_SYMBOL]
}

// Function to get a Redis client specifically for scripts (non-singleton)
async function getScriptRedisClient() {
  if (!process.env.REDIS_URL) {
    console.log('[Redis] No REDIS_URL found - using mock client for build environment')
    return mockRedisClient
  }

  console.log('[Redis] Creating dedicated client for script...')

  const client = createClient({
    url: process.env.REDIS_URL,
  }).on('error', (err) => console.error('[Redis] Script Client Error:', err))

  await client.connect()
  console.log('[Redis] Script client connected successfully')

  return client
}

export { getRedisClient, getScriptRedisClient }
