import { NextRequest, NextResponse } from 'next/server'
import { getFirestore } from 'firebase-admin/firestore'
import admin from '@/lib/firebase-admin'

const db = getFirestore()

// Middleware to check if user is admin
async function isAdmin(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  if (!token) return false

  try {
    const auth = admin.auth()
    const decodedToken = await auth.verifyIdToken(token)
    const userDoc = await db.collection('users').doc(decodedToken.uid).get()
    const userData = userDoc.data()
    return userData?.role === 'admin'
  } catch (error) {
    console.error('Admin verification error:', error)
    return false
  }
}

// GET /api/admin/logs - Get system logs
export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const severity = searchParams.get('severity')

    let query = db.collection('systemLogs').orderBy('timestamp', 'desc').limit(limit)
    
    if (severity) {
      query = query.where('severity', '==', severity)
    }

    const logsSnapshot = await query.get()
    const logs = logsSnapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data()
    }))

    return NextResponse.json({ logs })
  } catch (error) {
    console.error('Error fetching logs:', error)
    return NextResponse.json({ error: 'Failed to fetch logs' }, { status: 500 })
  }
}

// POST /api/admin/logs - Create system log entry
export async function POST(request: NextRequest) {
  if (!(await isAdmin(request))) {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
  }

  try {
    const { action, details, severity = 'info', user } = await request.json()

    const logEntry = {
      timestamp: new Date().toISOString(),
      action,
      details,
      severity,
      user: user || 'System',
      createdAt: new Date().toISOString()
    }

    await db.collection('systemLogs').add(logEntry)

    return NextResponse.json({ message: 'Log entry created successfully' })
  } catch (error) {
    console.error('Error creating log entry:', error)
    return NextResponse.json({ error: 'Failed to create log entry' }, { status: 500 })
  }
}
