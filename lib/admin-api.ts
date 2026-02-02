import { getAuth } from 'firebase/auth'
import { doc, getDoc, getDocs, collection, updateDoc, addDoc, query, orderBy, limit, where } from 'firebase/firestore'
import { db } from './firebase'

// Get current user's ID token
export async function getCurrentUserIdToken() {
  const auth = getAuth()
  const user = auth.currentUser
  
  if (!user) {
    throw new Error('No authenticated user')
  }

  try {
    return await user.getIdToken()
  } catch (error) {
    console.error('Error getting ID token:', error)
    throw new Error('Failed to get authentication token')
  }
}

// Check if current user is admin
export async function isCurrentUserAdmin() {
  const auth = getAuth()
  const user = auth.currentUser
  
  if (!user) return false

  try {
    const userDoc = await getDoc(doc(db, 'users', user.uid))
    const userData = userDoc.data()
    return userData?.role === 'admin'
  } catch (error) {
    console.error('Error checking admin status:', error)
    return false
  }
}

// Generic API call function with admin authentication
export async function adminApiCall(endpoint: string, options: RequestInit = {}) {
  const token = await getCurrentUserIdToken()
  
  const response = await fetch(`/api/admin/${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'API call failed')
  }

  return response.json()
}

// Admin API functions
export const adminApi = {
  // Users
  getUsers: () => adminApiCall('users'),
  createUser: (userData: any) => adminApiCall('users', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  // Settings
  getSettings: () => adminApiCall('settings'),
  updateSettings: (settings: any[]) => adminApiCall('settings', {
    method: 'PUT',
    body: JSON.stringify({ settings }),
  }),

  // Logs
  getLogs: (options?: { limit?: number; severity?: string }) => {
    const params = new URLSearchParams()
    if (options?.limit) params.append('limit', options.limit.toString())
    if (options?.severity) params.append('severity', options.severity)
    
    return adminApiCall(`logs?${params.toString()}`)
  },
  createLog: (logData: any) => adminApiCall('logs', {
    method: 'POST',
    body: JSON.stringify(logData),
  }),

  // Backup
  createBackup: () => adminApiCall('backup', {
    method: 'POST',
  }),
  getBackups: (limit?: number) => {
    const params = limit ? `?limit=${limit}` : ''
    return adminApiCall(`backup${params}`)
  },
}
