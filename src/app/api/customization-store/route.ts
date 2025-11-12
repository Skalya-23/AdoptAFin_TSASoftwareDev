import { NextRequest, NextResponse } from 'next/server';
import { getFullCustomizationStore } from '@/DB-Access/customizationData';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userEmail = searchParams.get('userEmail');

    if (!userEmail) {
      return NextResponse.json(
        { error: 'User email is required' },
        { status: 400 }
      );
    }

    // Get the user's customization store
    const customizationStore = await getFullCustomizationStore(userEmail);

    return NextResponse.json({
      success: true,
      customizationStore
    });

  } catch (error) {
    console.error('Error fetching customization store:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
