// app/api/auth/register/route.js
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, generateToken } from '@/lib/auth'

export async function POST(request) {
  try {
    const { email, phone, password, name, role, companyName, licenseNumber, vehicleType } = await request.json()

    // Validate required fields
    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { phone: phone || undefined }
        ]
      }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Create user
    const userData = {
      email,
      phone,
      password: hashedPassword,
      name,
      role,
    }

    // Add role-specific fields
    if (role === 'BUSINESS') {
      userData.companyName = companyName
    } else if (role === 'DRIVER') {
      userData.licenseNumber = licenseNumber
      userData.vehicleType = vehicleType
    }

    const user = await prisma.user.create({
      data: userData,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        companyName: true,
        licenseNumber: true,
        vehicleType: true
      }
    })

    // Generate token
    const token = generateToken(user.id, user.role)

    // Set cookie and return response
    const response = NextResponse.json({
      message: 'User created successfully',
      user
    })

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    })

    return response
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
