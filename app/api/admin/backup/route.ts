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

// POST /api/admin/backup - Create system backup
export async function POST(request: NextRequest) {
  if (!(await isAdmin(request))) {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
  }

  try {
    const collections = ['users', 'systemSettings', 'systemLogs', 'projects', 'invoices', 'expenses', 'employees', 'leaveRequests']
    const backupData: any = {}
    const timestamp = new Date().toISOString()

    // Backup each collection
    for (const collectionName of collections) {
      try {
        const snapshot = await db.collection(collectionName).get()
        backupData[collectionName] = snapshot.docs.map((doc: any) => ({
          id: doc.id,
          ...doc.data()
        }))
      } catch (error) {
        console.warn(`Failed to backup collection ${collectionName}:`, error)
        backupData[collectionName] = []
      }
    }

    // Create backup metadata
    backupData.metadata = {
      timestamp,
      version: '1.0',
      totalCollections: collections.length,
      backupId: `backup_${Date.now()}`
    }

    // Save backup to backups collection
    await db.collection('backups').add({
      ...backupData,
      createdAt: timestamp,
      createdBy: 'admin'
    })

    // Log the backup action
    await db.collection('systemLogs').add({
      timestamp,
      action: 'Backup Created',
      details: `System backup created with ${collections.length} collections`,
      severity: 'info',
      user: 'Admin',
      createdAt: timestamp
    })

    return NextResponse.json({ 
      message: 'Backup created successfully',
      backupId: backupData.metadata.backupId,
      collections: collections.length,
      timestamp
    })
  } catch (error) {
    console.error('Error creating backup:', error)
    return NextResponse.json({ error: 'Failed to create backup' }, { status: 500 })
  }
}

// GET /api/admin/backup - Get list of backups
export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')

    const snapshot = await db.collection('backups')
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get()

    const backups = snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data()
    }))

    return NextResponse.json({ backups })
  } catch (error) {
    console.error('Error fetching backups:', error)
    return NextResponse.json({ error: 'Failed to fetch backups' }, { status: 500 })
  }
}
