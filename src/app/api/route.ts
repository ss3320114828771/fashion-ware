import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api - API info or health check
export async function GET(request: NextRequest) {
  try {
    // Optional: Check database connection
    await prisma.$queryRaw`SELECT 1`;
    
    return NextResponse.json({
      success: true,
      message: 'API is working',
      timestamp: new Date().toISOString(),
      endpoints: {
        products: '/api/products',
        productById: '/api/products/[id]'
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

// POST /api - General purpose endpoint (optional)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Example: Handle different actions based on body
    const { action, data } = body;
    
    switch(action) {
      case 'ping':
        return NextResponse.json({ 
          success: true, 
          message: 'pong',
          received: data 
        });
      
      case 'echo':
        return NextResponse.json({ 
          success: true, 
          echo: data 
        });
      
      default:
        return NextResponse.json({ 
          success: false, 
          message: 'Unknown action' 
        }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      message: 'Invalid request body' 
    }, { status: 400 });
  }
}

// Optional: Other HTTP methods
export async function PUT(request: NextRequest) {
  return NextResponse.json({ 
    success: false, 
    message: 'PUT method not supported on root endpoint' 
  }, { status: 405 });
}

export async function DELETE(request: NextRequest) {
  return NextResponse.json({ 
    success: false, 
    message: 'DELETE method not supported on root endpoint' 
  }, { status: 405 });
}