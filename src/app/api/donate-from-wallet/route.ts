import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { donateFundsFromWallet } from '@/DB-Access/walletData';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, isRecurring = false } = body;

    // Validate input
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid donation amount' },
        { status: 400 }
      );
    }

    // Get user from Supabase
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userEmail = user.email;
    if (!userEmail) {
      return NextResponse.json(
        { error: 'User email not found' },
        { status: 400 }
      );
    }

    // Process donation from wallet
    const result = await donateFundsFromWallet(userEmail, amount, isRecurring);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: result.message,
        newBalance: result.newBalance,
        amount: amount,
        isRecurring: isRecurring
      });
    } else {
      return NextResponse.json(
        { error: result.message },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Error processing wallet donation:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
