import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { addPaidMoneyToWallet, registerWalletTransaction, getUserWalletBalance } from '@/DB-Access/walletData';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, cardNumber, expiryMonth, expiryYear, cvv } = body;

    // Validate input
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    if (!cardNumber || !expiryMonth || !expiryYear || !cvv) {
      return NextResponse.json(
        { error: 'Missing payment information' },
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

    // Validate card format (basic validation)
    const cleanCardNumber = cardNumber.replace(/\s/g, '');
    if (!/^\d{13,19}$/.test(cleanCardNumber)) {
      return NextResponse.json(
        { error: 'Invalid card number format' },
        { status: 400 }
      );
    }

    if (!/^\d{3,4}$/.test(cvv)) {
      return NextResponse.json(
        { error: 'Invalid CVV format' },
        { status: 400 }
      );
    }

    // In a real application, you would integrate with a payment processor like Stripe
    // For this demo, we'll simulate a successful payment
    const isPaymentSuccessful = true; // Simulate payment processing

    if (!isPaymentSuccessful) {
      return NextResponse.json(
        { error: 'Payment processing failed' },
        { status: 402 }
      );
    }

    // Add money to wallet with proper payment history details
    const details = JSON.stringify([{
      name: "Wallet Credit",
      quantity: 1,
      price: amount
    }]);
    
    const success = await addPaidMoneyToWallet(userEmail, amount, details);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to update wallet balance' },
        { status: 500 }
      );
    }

    // Register the transaction
    await registerWalletTransaction(
      userEmail,
        'topup',
        amount,
        `Added $${amount} to wallet via card payment`,
        'mixed'
    );

    // Get the updated balance to return
    const updatedBalance = await getUserWalletBalance(userEmail);

    return NextResponse.json({
      success: true,
      newBalance: updatedBalance,
      transactionAmount: amount,
      message: 'Money added successfully!'
    });

  } catch (error) {
    console.error('Error processing wallet top-up:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
