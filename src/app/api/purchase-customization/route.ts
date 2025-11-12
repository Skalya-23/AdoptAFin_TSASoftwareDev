import { NextRequest, NextResponse } from 'next/server';
import { addOwnedCustomizationItem } from '@/DB-Access/customizationData';
import { getUserWalletBalance, subtractMoneyFromWallet, addGamesMoneyToWallet, registerWalletTransaction } from '@/DB-Access/walletData';
import { availableHats, availableAccessories } from '@/lib/customizationData';

export async function POST(request: NextRequest) {
  try {
    const { userEmail, itemType, itemId } = await request.json();
    console.log(`[API] Purchase request: userEmail=${userEmail}, itemType=${itemType}, itemId=${itemId}`);

    if (!userEmail || !itemType || !itemId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Find the item and its price
    let item;
    let price;

    if (itemType === 'hat') {
      item = availableHats.find(h => h.id === itemId);
      price = item?.price;
    } else if (itemType === 'accessory') {
      item = availableAccessories.find(a => a.id === itemId);
      price = item?.price;
    }

    console.log(`[API] Found item:`, item, `Price: $${price}`);

    if (!item || !price) {
      return NextResponse.json(
        { error: 'Item not found or invalid' },
        { status: 404 }
      );
    }

    // Check user's wallet balance
    const walletBalance = await getUserWalletBalance(userEmail);
    console.log(`[API] Wallet balance:`, walletBalance);
    
    if (walletBalance.total_balance < price) {
      return NextResponse.json(
        { error: 'Insufficient wallet balance' },
        { status: 400 }
      );
    }

    // Process the purchase
    console.log(`[API] Processing purchase...`);
    const walletSuccess = await subtractMoneyFromWallet(userEmail, price);
    console.log(`[API] Wallet subtraction result:`, walletSuccess);
    
    if (!walletSuccess) {
      return NextResponse.json(
        { error: 'Failed to process payment' },
        { status: 500 }
      );
    }

    // Add item to user's collection
    const addSuccess = await addOwnedCustomizationItem(userEmail, itemType, itemId, price);
    if (!addSuccess) {
      // If adding item fails, try to refund the money to games balance
      await addGamesMoneyToWallet(userEmail, price);
      return NextResponse.json(
        { error: 'Failed to add item to collection' },
        { status: 500 }
      );
    }

    // Determine which balance type was used for transaction logging
    const balanceTypeUsed = walletBalance.games_balance >= price ? 'games' : 'mixed';

    // Register the transaction
    await registerWalletTransaction(
      userEmail,
      'spend',
      price,
      `Purchased ${item.name}`,
      balanceTypeUsed
    );

    // Get updated balance to return
    const updatedBalance = await getUserWalletBalance(userEmail);

    return NextResponse.json({
      success: true,
      message: `Successfully purchased ${item.name}!`,
      newBalance: updatedBalance,
      item: item
    });

  } catch (error) {
    console.error('Error purchasing customization item:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
