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

// GET /api/admin/settings - Get all system settings
export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
  }

  try {
    const settingsSnapshot = await db.collection('systemSettings').get()
    const settings = settingsSnapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data()
    }))

    return NextResponse.json({ settings })
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 })
  }
}

// PUT /api/admin/settings - Update system settings
export async function PUT(request: NextRequest) {
  if (!(await isAdmin(request))) {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
  }

  try {
    const { settings } = await request.json()

    // Update each setting
    const updatePromises = settings.map(async (setting: any) => {
      await db.collection('systemSettings').doc(setting.id).update({
        value: setting.value,
        updatedAt: new Date().toISOString()
      })
    })

    await Promise.all(updatePromises)

    return NextResponse.json({ message: 'Settings updated successfully' })
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}
