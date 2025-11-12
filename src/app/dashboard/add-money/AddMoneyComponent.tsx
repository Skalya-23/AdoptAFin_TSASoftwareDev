"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CreditCard, DollarSign, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

interface AddMoneyComponentProps {
  userEmail: string;
  gamesBalance: number;
  paidBalance: number;
  currentBalance: number;
}

interface CheckoutPageProps {
  amount: number;
  userEmail: string;
  onBack: () => void;
  onComplete: () => void;
}

// Checkout component with same validation as donate page
const CheckoutPage: React.FC<CheckoutPageProps> = ({
  amount,
  userEmail,
  onBack,
  onComplete,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState(userEmail);
  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCvv] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate months and years for dropdowns
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear + i);
  const months = [
    { value: "01", label: "01 - January" },
    { value: "02", label: "02 - February" },
    { value: "03", label: "03 - March" },
    { value: "04", label: "04 - April" },
    { value: "05", label: "05 - May" },
    { value: "06", label: "06 - June" },
    { value: "07", label: "07 - July" },
    { value: "08", label: "08 - August" },
    { value: "09", label: "09 - September" },
    { value: "10", label: "10 - October" },
    { value: "11", label: "11 - November" },
    { value: "12", label: "12 - December" },
  ];

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  // Form validation
  const isFormValid = () => {
    return (
      email &&
      cardNumber.replace(/\s/g, "").length >= 13 &&
      name &&
      expiryMonth &&
      expiryYear &&
      cvv.length >= 3
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;

    setIsSubmitting(true);

    try {
      // Call API to add money to wallet
      const response = await fetch("/api/add-money", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          cardNumber,
          expiryMonth,
          expiryYear,
          cvv,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        // Show success message
        setTimeout(() => {
          setIsSubmitting(false);
          onComplete();
        }, 2000);
      } else {
        console.error("Failed to add money:", result.error);
        setIsSubmitting(false);
        // You might want to show an error message to the user here
      }
    } catch (error) {
      console.error("Error adding money:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0c4a6e] via-[#0369a1] to-[#0c4a6e] text-white relative overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center text-cyan-300 hover:text-white mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Amount Selection
        </button>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-cyan-200/20">
          <h1 className="text-3xl font-bold text-white mb-8 font-love-ya">
            Complete Your Purchase
          </h1>

          <div className="mb-10 border-b border-white/20 pb-8">
            <h2 className="text-xl font-semibold text-white mb-6 font-love-ya">
              Order Summary
            </h2>
            <div className="bg-cyan-100/10 p-4 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium font-love-ya">Wallet Top-up</h3>
                    <p className="text-slate-400 text-sm">
                      Add funds to your account
                    </p>
                  </div>
                </div>
                <span className="text-cyan-300 font-semibold text-xl">
                  ${amount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-cyan-300 text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 bg-white/20 border border-cyan-200/20 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-cyan-300 text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 bg-white/20 border border-cyan-200/20 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-cyan-300 text-sm font-medium mb-2">
                Card Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="w-full px-4 py-3 bg-white/20 border border-cyan-200/20 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(formatCardNumber(e.target.value))
                  }
                  required
                />
                <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-cyan-300 text-sm font-medium mb-2">
                  Month
                </label>
                <select
                  value={expiryMonth}
                  onChange={(e) => setExpiryMonth(e.target.value)}
                  className="w-full px-3 py-3 bg-white/20 border border-cyan-200/20 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                >
                  <option value="" className="bg-slate-800">
                    Month
                  </option>
                  {months.map((month) => (
                    <option
                      key={month.value}
                      value={month.value}
                      className="bg-slate-800"
                    >
                      {month.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-cyan-300 text-sm font-medium mb-2">
                  Year
                </label>
                <select
                  value={expiryYear}
                  onChange={(e) => setExpiryYear(e.target.value)}
                  className="w-full px-3 py-3 bg-white/20 border border-cyan-200/20 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                >
                  <option value="" className="bg-slate-800">
                    Year
                  </option>
                  {years.map((year) => (
                    <option key={year} value={year} className="bg-slate-800">
                      {year}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-cyan-300 text-sm font-medium mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  placeholder="123"
                  maxLength={4}
                  className="w-full px-3 py-3 bg-white/20 border border-cyan-200/20 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  value={cvv}
                  onChange={(e) =>
                    setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!isFormValid() || isSubmitting}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 ${
                isFormValid() && !isSubmitting
                  ? "bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Processing...
                </div>
              ) : (
                `Add $${amount.toFixed(2)} to Wallet`
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export const AddMoneyComponent: React.FC<AddMoneyComponentProps> = ({
  userEmail,
  gamesBalance = 0,
  paidBalance = 0,
  currentBalance = 0,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const router = useRouter();

  const presetAmounts = [10, 25, 50, 100, 250, 500];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount === selectedAmount ? null : amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const getCurrentAmount = () => {
    return selectedAmount || parseFloat(customAmount) || 0;
  };

  const handleProceedToCheckout = () => {
    if (getCurrentAmount() > 0) {
      setShowCheckout(true);
    }
  };

  const handleCheckoutComplete = () => {
    // setShowCheckout(false);
    // setSelectedAmount(null);
    // setCustomAmount('');
    // Navigate back to dashboard or refresh the page
    router.push("/dashboard/customize");
  };

  if (showCheckout) {
    return (
      <CheckoutPage
        amount={getCurrentAmount()}
        userEmail={userEmail}
        onBack={() => setShowCheckout(false)}
        onComplete={handleCheckoutComplete}
      />
    );
  }

  return (
    <section className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-love-ya">
            <span className="bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
              Add Money to Wallet
            </span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Top up your wallet to purchase fish customizations and more!
          </p>

          {/* Current Balance */}
          <div className="mt-6 inline-block bg-slate-800/50 rounded-xl px-6 py-3 border border-slate-700/50">
            <span className="text-slate-400">Current Balance: </span>
            <span className="text-green-400 font-bold text-xl">
            (Games: ${gamesBalance.toFixed(2)}, Paid: ${paidBalance.toFixed(2)})
              ${currentBalance.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center text-cyan-300 hover:text-white transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Customization
          </button>
        </div>

        {/* Amount Selection */}
        <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center font-love-ya">
            Select Amount
          </h2>

          {/* Preset Amounts */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {presetAmounts.map((amount) => (
              <motion.button
                key={amount}
                onClick={() => handleAmountSelect(amount)}
                className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                  selectedAmount === amount
                    ? "border-green-500 bg-green-500/20 scale-105"
                    : "border-slate-600 bg-slate-700/50 hover:border-slate-500"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-3xl font-bold text-white">${amount}</div>
                <div className="text-slate-400 text-sm">
                  {amount <= 50
                    ? "Small top-up"
                    : amount <= 250
                    ? "Popular choice"
                    : "Best value"}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Custom Amount */}
          <div className="mb-6">
            <label className="block text-slate-300 text-lg font-medium mb-3">
              Or enter a custom amount:
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="number"
                min="1"
                max="10000"
                step="0.01"
                placeholder="0.00"
                value={customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-700/50 border border-slate-600 text-white text-xl rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            {customAmount && parseFloat(customAmount) > 0 && (
              <p className="text-green-400 text-sm mt-2">
                ✓ Custom amount: ${parseFloat(customAmount).toFixed(2)}
              </p>
            )}
          </div>

          {/* Selected Amount Display */}
          <AnimatePresence>
            {getCurrentAmount() > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-green-900/30 rounded-xl p-6 border border-green-500/30 mb-6"
              >
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-2 font-love-ya">
                    Selected Amount
                  </h3>
                  <div className="text-4xl font-bold text-green-400">
                    ${getCurrentAmount().toFixed(2)}
                  </div>
                  <p className="text-slate-300 mt-2">
                    New balance will be: $
                    {(currentBalance + getCurrentAmount()).toFixed(2)}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Proceed Button */}
          <button
            onClick={handleProceedToCheckout}
            disabled={getCurrentAmount() === 0}
            className={`w-full py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 ${
              getCurrentAmount() > 0
                ? "bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600 hover:scale-105"
                : "bg-gray-600 text-gray-400 cursor-not-allowed"
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <CreditCard className="w-5 h-5" />
              <span>
                {getCurrentAmount() > 0
                  ? `Proceed to Payment - $${getCurrentAmount().toFixed(2)}`
                  : "Select an amount to continue"}
              </span>
            </div>
          </button>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-800/30 rounded-xl p-6 text-center">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-lg font-semibold text-teal-400 mb-2 font-love-ya">
              Fish Customization
            </h3>
            <p className="text-slate-400 text-sm">
              Buy premium hats, accessories, and color variations for your fish
            </p>
          </div>
          <div className="bg-slate-800/30 rounded-xl p-6 text-center">
            <div className="text-4xl mb-4">📦</div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-2 font-love-ya">
              Hat Crates
            </h3>
            <p className="text-slate-400 text-sm">
              Purchase mystery crates with rare and legendary customizations
            </p>
          </div>
          <div className="bg-slate-800/30 rounded-xl p-6 text-center">
            <div className="text-4xl mb-4">🎮</div>
            <h3 className="text-lg font-semibold text-purple-400 mb-2 font-love-ya">
              Future Features
            </h3>
            <p className="text-slate-400 text-sm">
              More ways to spend and earn money coming soon!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
