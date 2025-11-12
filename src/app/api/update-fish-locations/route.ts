import { NextRequest, NextResponse } from 'next/server';
import { simulateSmallFishMovement, getUserAdoptedFish } from '@/DB-Access/userData';

export async function POST(request: NextRequest) {
  try {
    const { userEmail } = await request.json();
    
    if (!userEmail) {
      return NextResponse.json(
        { error: 'User email is required' }, 
        { status: 400 }
      );
    }

    // Simulate small fish movement
    await simulateSmallFishMovement(userEmail);
    
    // Get updated fish data
    const updatedFishList = await getUserAdoptedFish(userEmail);
    
    return NextResponse.json({ 
      success: true, 
      fishList: updatedFishList 
    });
  } catch (error) {
    console.error('Error updating fish locations:', error);
    return NextResponse.json(
      { error: 'Failed to update fish locations' }, 
      { status: 500 }
    );
  }
}
