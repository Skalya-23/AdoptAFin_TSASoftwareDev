import { createClient } from '@/utils/supabase/client';

export interface WalletBalance {
  games_balance: number;
  paid_balance: number;
  total_balance: number;
}

export interface WalletRecord {
  id: string;
  user_email: string;
  games_balance: number;
  paid_balance: number;
  created_at: string;
}

/**
 * Get user's wallet balance (both games and paid balance)
 */
export async function getUserWalletBalance(userEmail: string): Promise<WalletBalance> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('wallet')
    .select('games_balance, paid_balance')
    .eq('user_email', userEmail)
    .single();

  if (error) {
    console.error('Error fetching wallet balance:', error);
    // Return default balances if wallet doesn't exist
    return {
      games_balance: 0,
      paid_balance: 0,
      total_balance: 0
    };
  }

  const games_balance = data?.games_balance || 0;
  const paid_balance = data?.paid_balance || 0;
  
  return {
    games_balance,
    paid_balance,
    total_balance: games_balance + paid_balance
  };
}

/**
 * Get total wallet balance (for backward compatibility)
 */
export async function getUserTotalBalance(userEmail: string): Promise<number> {
  const balances = await getUserWalletBalance(userEmail);
  return balances.total_balance;
}

/**
 * Subtract money from wallet using smart logic:
 * 1. First deduct from games_balance
 * 2. If games_balance is insufficient, deduct remainder from paid_balance
 */
export async function subtractMoneyFromWallet(userEmail: string, amount: number): Promise<boolean> {
  const supabase = await createClient();
  
  try {
    console.log(`[WALLET] Subtracting $${amount} from wallet for user: ${userEmail}`);
    
    // Get current balances
    const balances = await getUserWalletBalance(userEmail);
    console.log(`[WALLET] Current balances:`, balances);
    
    // Check if user has enough total balance
    if (balances.total_balance < amount) {
      console.error('[WALLET] Insufficient total balance:', balances.total_balance, 'needed:', amount);
      return false;
    }

    let newGamesBalance = balances.games_balance;
    let newPaidBalance = balances.paid_balance;

    // Deduct from games balance first
    if (balances.games_balance >= amount) {
      // Entire amount can be deducted from games balance
      newGamesBalance = balances.games_balance - amount;
      console.log(`[WALLET] Deducting entirely from games balance: ${balances.games_balance} -> ${newGamesBalance}`);
    } else {
      // Deduct all games balance, then remainder from paid balance
      const remainder = amount - balances.games_balance;
      newGamesBalance = 0;
      newPaidBalance = balances.paid_balance - remainder;
      console.log(`[WALLET] Deducting from both: games ${balances.games_balance} -> 0, paid ${balances.paid_balance} -> ${newPaidBalance}`);
    }

    console.log(`[WALLET] New balances to save: games=${newGamesBalance}, paid=${newPaidBalance}`);

    // Update the wallet using safe update pattern
    const { error } = await supabase
      .from('wallet')
      .update({
        games_balance: newGamesBalance,
        paid_balance: newPaidBalance,
      })
      .eq('user_email', userEmail);

    if (error) {
      console.error('[WALLET] Error updating wallet balance:', error);
      return false;
    }

    console.log('[WALLET] Successfully updated wallet');
    return true;
  } catch (error) {
    console.error('[WALLET] Error in subtractMoneyFromWallet:', error);
    return false;
  }
}

/**
 * Add money to games balance (from game earnings)
 */
export async function addGamesMoneyToWallet(userEmail: string, amount: number): Promise<boolean> {
  const supabase = await createClient();
  
  try {
    const balances = await getUserWalletBalance(userEmail);
    
    // Check if wallet exists
    const { data: existingWallet } = await supabase
      .from('wallet')
      .select('id')
      .eq('user_email', userEmail)
      .single();

    if (existingWallet) {
      // Update existing wallet
      const { error } = await supabase
        .from('wallet')
        .update({
          games_balance: balances.games_balance + amount,
          paid_balance: balances.paid_balance,
        })
        .eq('user_email', userEmail);

      if (error) {
        console.error('Error updating games money in wallet:', error);
        return false;
      }
    } else {
      // Insert new wallet
      const { error } = await supabase
        .from('wallet')
        .insert({
          user_email: userEmail,
          games_balance: amount,
          paid_balance: 0,
        });

      if (error) {
        console.error('Error inserting new wallet for games money:', error);
        return false;
      }
    }

    return true;
  } catch (error) {
    console.error('Error in addGamesMoneyToWallet:', error);
    return false;
  }
}

/**
 * Add money to paid balance (from user payments)
 */
export async function addPaidMoneyToWallet(userEmail: string, amount: number, details?: string): Promise<boolean> {
  const supabase = await createClient();
  
  try {
    const balances = await getUserWalletBalance(userEmail);
    
    // Check if wallet exists
    const { data: existingWallet } = await supabase
      .from('wallet')
      .select('id')
      .eq('user_email', userEmail)
      .single();

    if (existingWallet) {
      // Update existing wallet
      const { error } = await supabase
        .from('wallet')
        .update({
          games_balance: balances.games_balance,
          paid_balance: balances.paid_balance + amount,
        })
        .eq('user_email', userEmail);

      if (error) {
        console.error('Error updating paid money in wallet:', error);
        return false;
      }
    } else {
      // Insert new wallet
      const { error } = await supabase
        .from('wallet')
        .insert({
          user_email: userEmail,
          games_balance: 0,
          paid_balance: amount,
        });

      if (error) {
        console.error('Error inserting new wallet for paid money:', error);
        return false;
      }
    }

    // Log to payment history
    const paymentHistoryError = await logPaymentHistory(
      userEmail,
      amount,
      'credit balance',
      details || JSON.stringify([{ name: "Wallet Credit", quantity: 1, price: amount }])
    );

    if (paymentHistoryError) {
      console.warn('Wallet updated but failed to log payment history:', paymentHistoryError);
      // Don't fail the transaction if payment history logging fails
    }

    return true;
  } catch (error) {
    console.error('Error in addPaidMoneyToWallet:', error);
    return false;
  }
}

/**
 * Legacy function for backward compatibility
 * @deprecated Use addGamesMoneyToWallet or addPaidMoneyToWallet instead
 */
export async function addMoneyToWallet(userEmail: string, amount: number): Promise<boolean> {
  // Default to adding to games balance for backward compatibility
  return addPaidMoneyToWallet(userEmail, amount);
}

/**
 * Register a wallet transaction for audit purposes
 */
export async function registerWalletTransaction(
  userEmail: string, 
  type: 'earn' | 'spend' | 'topup',
  amount: number,
  description: string,
  balanceType: 'games' | 'paid' | 'mixed' = 'games'
): Promise<boolean> {
  const supabase = await createClient();
  
  try {
    const { error } = await supabase
      .from('wallet_transactions')
      .insert({
        user_email: userEmail,
        transaction_type: type,
        amount: amount,
        description: description,
        balance_type: balanceType,
        created_at: new Date().toISOString()
      });

    if (error) {
      console.error('Error registering wallet transaction:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in registerWalletTransaction:', error);
    return false;
  }
}

/**
 * Initialize wallet for new user
 */
export async function initializeWallet(userEmail: string): Promise<boolean> {
  const supabase = await createClient();
  
  try {
    // Check if wallet already exists
    const { data: existingWallet } = await supabase
      .from('wallet')
      .select('id')
      .eq('user_email', userEmail)
      .single();

    if (!existingWallet) {
      // Insert new wallet only if it doesn't exist
      const { error } = await supabase
        .from('wallet')
        .insert({
          user_email: userEmail,
          games_balance: 0,
          paid_balance: 0,
        });

      if (error) {
        console.error('Error initializing wallet:', error);
        return false;
      }
    }

    return true;
  } catch (error) {
    console.error('Error in initializeWallet:', error);
    return false;
  }
}

/**
 * Log a payment history transaction
 */
async function logPaymentHistory(
  userEmail: string,
  amountPaid: number,
  type: 'adopted' | 'donated' | 'credit balance',
  details: string
): Promise<string | null> {
  const supabase = await createClient();
  
  try {
    const { error } = await supabase
      .from('paymentHistory')
      .insert({
        userEmail: userEmail,
        amountPaid: amountPaid,
        purchaseDate: new Date().toISOString(),
        type: type,
        details: details
      });

    if (error) {
      console.error('Error logging payment history:', error);
      return error.message;
    }

    return null; // Success
  } catch (error) {
    console.error('Error in logPaymentHistory:', error);
    return error instanceof Error ? error.message : 'Unknown error';
  }
}

/**
 * Purchase an egg and log to payment history
 */
export async function purchaseEgg(
  userEmail: string,
  eggName: string,
  price: number,
  quantity: number = 1
): Promise<{ success: boolean; message: string; newBalance?: WalletBalance }> {
  const supabase = await createClient();
  
  try {
    // Check if user has enough balance
    const walletBalance = await getUserWalletBalance(userEmail);
    const totalCost = price * quantity;
    
    if (walletBalance.total_balance < totalCost) {
      return {
        success: false,
        message: `Insufficient balance. Need $${totalCost.toFixed(2)}, have $${walletBalance.total_balance.toFixed(2)}`
      };
    }

    // Subtract money from wallet using smart logic
    const walletSuccess = await subtractMoneyFromWallet(userEmail, totalCost);
    if (!walletSuccess) {
      return {
        success: false,
        message: 'Failed to process payment'
      };
    }

    // Create details string for payment history
    const details = JSON.stringify([{
      name: eggName,
      quantity: quantity,
      price: price
    }]);

    // Log to payment history
    const paymentHistoryError = await logPaymentHistory(
      userEmail,
      totalCost,
      'adopted',
      details
    );

    if (paymentHistoryError) {
      console.warn('Payment processed but failed to log payment history:', paymentHistoryError);
      // Don't fail the transaction if payment history logging fails
    }

    // Get updated balance
    const updatedBalance = await getUserWalletBalance(userEmail);

    return {
      success: true,
      message: `Successfully purchased ${quantity}x ${eggName}!`,
      newBalance: updatedBalance
    };

  } catch (error) {
    console.error('Error purchasing egg:', error);
    return {
      success: false,
      message: 'An error occurred during purchase'
    };
  }
}

/**
 * Process a donation from wallet balance and log to payment history
 */
export async function donateFundsFromWallet(
  userEmail: string,
  amount: number,
  isRecurring: boolean = false
): Promise<{ success: boolean; message: string; newBalance?: WalletBalance }> {
  
  try {
    // Check if user has enough balance
    const walletBalance = await getUserWalletBalance(userEmail);
    
    if (walletBalance.total_balance < amount) {
      return {
        success: false,
        message: `Insufficient balance. Need $${amount.toFixed(2)}, have $${walletBalance.total_balance.toFixed(2)}`
      };
    }

    // Subtract money from wallet using smart logic
    const walletSuccess = await subtractMoneyFromWallet(userEmail, amount);
    if (!walletSuccess) {
      return {
        success: false,
        message: 'Failed to process payment from wallet'
      };
    }

    // Create details string for payment history
    const details = JSON.stringify([{
      name: isRecurring ? "Recurring Donation (from wallet)" : "One-time Donation (from wallet)",
      quantity: 1,
      price: amount
    }]);

    // Log to payment history
    const paymentHistoryError = await logPaymentHistory(
      userEmail,
      amount,
      'donated',
      details
    );

    if (paymentHistoryError) {
      console.warn('Donation processed but failed to log payment history:', paymentHistoryError);
      // Don't fail the transaction if payment history logging fails
    }

    // Get updated balance
    const updatedBalance = await getUserWalletBalance(userEmail);

    return {
      success: true,
      message: `Thank you for your ${isRecurring ? 'recurring ' : ''}donation of $${amount.toFixed(2)} from your wallet!`,
      newBalance: updatedBalance
    };

  } catch (error) {
    console.error('Error processing wallet donation:', error);
    return {
      success: false,
      message: 'An error occurred during donation'
    };
  }
}
