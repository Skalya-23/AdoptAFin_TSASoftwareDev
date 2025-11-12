import { NextRequest, NextResponse } from 'next/server';
import { purchaseEgg } from '@/DB-Access/walletData';
import { registerEggPurchase } from '@/DB-Access/postData';

export async function POST(request: NextRequest) {
  try {
    const { userEmail, items } = await request.json();

    if (!userEmail || !items || !Array.isArray(items)) {
      return NextResponse.json(
        { error: 'Missing required fields: userEmail and items array' },
        { status: 400 }
      );
    }

    // Calculate total cost
    const totalCost = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    
    // Process each egg purchase through the wallet system
    const results = [];
    let totalSuccess = true;
    let newBalance = null;

    for (const item of items) {
      // Use the new purchaseEgg function that handles wallet deduction and payment history
      const result = await purchaseEgg(
        userEmail,
        item.name,
        item.price,
        item.quantity
      );

      if (result.success) {
        newBalance = result.newBalance;
        
        // Also insert into the eggs table for game functionality
        const eggInsertResult = await registerEggPurchase(
          userEmail,
          item.image,
          item.price,
          item.quantity,
          item.type,
          item.name
        );

        results.push({
          item: item.name,
          success: true,
          message: result.message,
          eggTableResult: eggInsertResult
        });
      } else {
        totalSuccess = false;
        results.push({
          item: item.name,
          success: false,
          message: result.message
        });
        break; // Stop processing if any purchase fails
      }
    }

    if (totalSuccess) {
      return NextResponse.json({
        success: true,
        message: 'All eggs purchased successfully!',
        results,
        newBalance,
        totalCost
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Purchase failed',
        results
      }, { status: 400 });
    }

  } catch (error) {
    console.error('Error processing egg purchase:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
