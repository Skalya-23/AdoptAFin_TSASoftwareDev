import { NextRequest, NextResponse } from 'next/server';
import { saveFishCustomization } from '@/DB-Access/customizationData';
import { FishCustomization } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { userEmail, fishId, customization } = await request.json();

    if (!userEmail || !fishId || !customization) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Save the customization to the adoptedFish table
    const success = await saveFishCustomization(userEmail, fishId, customization as FishCustomization);
    
    if (!success) {
      return NextResponse.json(
        { error: 'Failed to save customization' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Customization saved successfully!'
    });

  } catch (error) {
    console.error('Error saving fish customization:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
