import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

/**
 * Log a donation to payment history
 */
async function logDonationToPaymentHistory(
  userEmail: string,
  amount: number,
  isRecurring: boolean = false
): Promise<string | null> {
  const supabase = await createClient();
  
  try {
    const details = JSON.stringify([{
      name: isRecurring ? "Recurring Donation" : "One-time Donation",
      quantity: 1,
      price: amount
    }]);

    const { error } = await supabase
      .from('paymentHistory')
      .insert({
        userEmail: userEmail,
        amountPaid: amount,
        purchaseDate: new Date().toISOString(),
        type: 'donated',
        details: details
      });

    if (error) {
      console.error('Error logging donation to payment history:', error);
      return error.message;
    }

    return null; // Success
  } catch (error) {
    console.error('Error in logDonationToPaymentHistory:', error);
    return error instanceof Error ? error.message : 'Unknown error';
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      amount, 
      isRecurring = false,
      cardNumber, 
      expiryMonth, 
      expiryYear, 
      cvv,
      email,
      cardName
    } = body;

    // Validate input
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid donation amount' },
        { status: 400 }
      );
    }

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    if (!cardNumber || !expiryMonth || !expiryYear || !cvv || !cardName) {
      return NextResponse.json(
        { error: 'Missing payment information' },
        { status: 400 }
      );
    }

    // Get user from Supabase (optional - donations can be from non-users)
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Use logged-in user email if available, otherwise use provided email
    const donorEmail = user?.email || email;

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

    // Log donation to payment history
    const paymentHistoryError = await logDonationToPaymentHistory(
      donorEmail,
      amount,
      isRecurring
    );

    if (paymentHistoryError) {
      console.warn('Payment processed but failed to log to payment history:', paymentHistoryError);
      // Don't fail the donation if payment history logging fails
    }

    return NextResponse.json({
      success: true,
      message: `Thank you for your ${isRecurring ? 'recurring ' : ''}donation of $${amount.toFixed(2)}!`,
      amount: amount,
      isRecurring: isRecurring,
      donorEmail: donorEmail
    });

  } catch (error) {
    console.error('Error processing donation:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
