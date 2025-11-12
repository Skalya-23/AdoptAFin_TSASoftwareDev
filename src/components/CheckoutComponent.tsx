import React, { useState, useEffect } from 'react';
import { X, Sparkles, CreditCard, Lock } from 'lucide-react';
import { CartItem, SimpleCheckoutFormData } from '@/lib/types';
import { redirect } from 'next/navigation';
import { getCurrentUserEmail } from '@/DB-Access/userData';
import { EggIcon } from './cart-preview';
import { registerEggPurchase } from '@/DB-Access/postData';

interface CheckoutPageProps {
  items: CartItem[];
  onBack: () => void;
  onComplete: (formData: SimpleCheckoutFormData) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ items, onBack, onComplete }) => {
  const [cardForm, setCardForm] = useState({
    name: '',
    email: '',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-fill user email on component mount
  useEffect(() => {
    const fillUserEmail = async () => {
      try {
        const userEmail = await getCurrentUserEmail();
        if (userEmail) {
          setCardForm(prev => ({ ...prev, email: userEmail }));
        }
      } catch (err) {
        console.error('Error fetching user email:', err);
      }
    };
    fillUserEmail();
  }, []);

  const handleCardFormChange = (field: string, value: string) => {
    setCardForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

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

  const isFormValid = () => {
    return (
      cardForm.name.trim() &&
      cardForm.email &&
      cardForm.cardNumber.replace(/\s/g, "").length >= 13 &&
      cardForm.expiryMonth &&
      cardForm.expiryYear &&
      cardForm.cvv.length >= 3
    );
  };

  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
        onComplete({ name: cardForm.name, email: cardForm.email });
        items.forEach(item => {
            registerEggPurchase(cardForm.email, item.image, item.price, item.quantity, item.type, item.item.name, item.rarity || 'common')
        });
    }, 1500);
    setTimeout(() => {
        redirect('/dashboard/my-eggs');
    }, 1000);
  };
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0c4a6e] via-[#0369a1] to-[#0c4a6e] text-white relative overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onBack}
          className="flex items-center text-cyan-300 hover:text-white mb-8 transition-colors duration-200"
        >
          <X className="w-5 h-5 mr-2" />
          Back to Shop
        </button>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-cyan-200/20">
          <h1 className="text-3xl font-bold text-white mb-8">Complete Your Purchase</h1>

          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl">
              <p className="text-red-200 text-center">{error}</p>
            </div>
          )}

          <div className="mb-10 border-b border-white/20 pb-8">
            <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={index} className="flex items-center justify-between bg-cyan-100/10 p-4 rounded-xl">
                  <div className="flex items-center space-x-4">
                    {item.type === 'egg' && item.rarity && ['common', 'rare', 'epic', 'legendary'].includes(item.rarity) ? (
                      <div className="w-16 h-16 flex items-center justify-center">
                        <div className="scale-125">
                          <EggIcon rarity={item.rarity as 'common' | 'rare' | 'epic' | 'legendary'} />
                        </div>
                      </div>
                    ) : (
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover shadow-sm" />
                    )}
                    <span className="font-medium text-white">
                      {item.name} {item.quantity > 1 && `(${item.quantity})`}
                    </span>
                  </div>
                  <span className="text-cyan-300 font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-6 font-semibold text-lg">
                <span className="text-white">Total</span>
                <span className="text-cyan-300">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-cyan-300 text-sm font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={cardForm.name}
                onChange={(e) => handleCardFormChange("name", e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-cyan-300 text-sm font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={cardForm.email}
                onChange={(e) => handleCardFormChange("email", e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                required
              />
            </div>

            {/* Card Number */}
            <div>
              <label className="block text-cyan-300 text-sm font-medium mb-2">
                Card Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={cardForm.cardNumber}
                  onChange={(e) =>
                    handleCardFormChange(
                      "cardNumber",
                      formatCardNumber(e.target.value)
                    )
                  }
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="w-full px-4 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                  required
                />
                <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
              </div>
            </div>

            {/* Expiry and CVV */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-cyan-300 text-sm font-medium mb-2">
                  Month
                </label>
                <select
                  value={cardForm.expiryMonth}
                  onChange={(e) =>
                    handleCardFormChange("expiryMonth", e.target.value)
                  }
                  className="w-full px-3 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                  required
                >
                  <option value="" className="bg-slate-800">
                    Month
                  </option>
                  {Array.from({ length: 12 }, (_, i) => {
                    const month = String(i + 1).padStart(2, '0');
                    const monthName = new Date(2000, i).toLocaleString('default', { month: 'long' });
                    return (
                      <option
                        key={month}
                        value={month}
                        className="bg-slate-800"
                      >
                        {month} - {monthName}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block text-cyan-300 text-sm font-medium mb-2">
                  Year
                </label>
                <select
                  value={cardForm.expiryYear}
                  onChange={(e) =>
                    handleCardFormChange("expiryYear", e.target.value)
                  }
                  className="w-full px-3 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                  required
                >
                  <option value="" className="bg-slate-800">
                    Year
                  </option>
                  {Array.from({ length: 20 }, (_, i) => {
                    const year = new Date().getFullYear() + i;
                    return (
                      <option
                        key={year}
                        value={year}
                        className="bg-slate-800"
                      >
                        {year}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block text-cyan-300 text-sm font-medium mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  value={cardForm.cvv}
                  onChange={(e) =>
                    handleCardFormChange(
                      "cvv",
                      e.target.value.replace(/\D/g, "").slice(0, 4)
                    )
                  }
                  placeholder="123"
                  maxLength={4}
                  className="w-full px-3 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* Security Notice */}
            <div className="p-3 bg-green-500/10 border border-green-400/30 rounded-lg mb-6">
              <div className="flex items-center gap-2 text-green-300 text-sm">
                <Lock className="w-4 h-4" />
                Your payment is secured with 256-bit SSL encryption
              </div>
            </div>

            <button
              type="submit"
              disabled={!isFormValid() || isSubmitting}
              className={`w-full py-4 font-semibold text-lg rounded-xl shadow-lg relative overflow-hidden transition-all duration-300 ${
                isFormValid() && !isSubmitting
                  ? "bg-gradient-to-r from-cyan-500 to-cyan-700 text-white hover:from-cyan-600 hover:to-cyan-800 hover:shadow-xl"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing Payment...
                </div>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Lock className="w-5 h-5" />
                  Complete Purchase - ${total.toFixed(2)}
                </span>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 flex justify-center">
          <Sparkles className="w-6 h-6 text-coral-400 animate-pulse" />
        </div>
      </div>
    </div>
  );
};
