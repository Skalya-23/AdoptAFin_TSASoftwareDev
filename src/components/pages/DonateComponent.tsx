"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Fish,
  Waves,
  CreditCard,
  ArrowLeft,
  CheckCircle,
  Tractor as Coral,
  TreePine,
  Shield,
  Droplets,
  Lock,
} from "lucide-react";
import { registerDonation } from "@/DB-Access/postData";

const DonationCard: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [isRecurring, setIsRecurring] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [animatedImpact, setAnimatedImpact] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Credit card form state
  const [cardForm, setCardForm] = useState({
    email: "",
    cardNumber: "",
    cardName: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
  });

  const presetAmounts = [5, 10, 25, 50, 100, 250];

  const calculateImpact = (amount: number) => {
    return {
      fish: Math.floor(amount * 2.5), // Fish protected for a month (based on habitat density & curtain area)
      coral: Math.floor(amount / 15) || 1, // Square feet of coral restored
      cleanup: Math.floor(amount / 1.25) || 1, // Pounds of plastic removed
      research: Math.floor(amount / 100) || 1, // Days of marine research funded
      habitat: Math.floor(amount / 10) || 1, // Square meters of marine habitat protected
      education: Math.floor(amount / 4) || 1, // Students educated
    };
  };

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount === selectedAmount ? null : amount);
    setCustomAmount("");
    animateImpactCounter(amount);
  };

  const handleCustomAmountChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    setCustomAmount(value);
    setSelectedAmount(null);
    animateImpactCounter(numValue);
  };

  const animateImpactCounter = (targetAmount: number) => {
    const duration = 1000;
    const steps = 30;
    const increment = targetAmount / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetAmount) {
        current = targetAmount;
        clearInterval(timer);
      }
      setAnimatedImpact(current);
    }, duration / steps);
  };

  const getCurrentAmount = () => {
    return selectedAmount || parseFloat(customAmount) || 0;
  };

  const impact = calculateImpact(animatedImpact);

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
      cardForm.email &&
      cardForm.cardNumber.replace(/\s/g, "").length >= 13 &&
      cardForm.cardName &&
      cardForm.expiryMonth &&
      cardForm.expiryYear &&
      cardForm.cvv.length >= 3
    );
  };

  const handlePayment = async () => {
    if (!isFormValid()) return;

    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch('/api/donate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: getCurrentAmount(),
          isRecurring: isRecurring,
          email: cardForm.email,
          cardNumber: cardForm.cardNumber,
          cardName: cardForm.cardName,
          expiryMonth: cardForm.expiryMonth,
          expiryYear: cardForm.expiryYear,
          cvv: cardForm.cvv
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsProcessing(false);
        setShowPayment(false);
        setShowSuccess(true);

        // Auto-close success modal after 5 seconds
        setTimeout(() => {
          setShowSuccess(false);
          // Reset form
          setSelectedAmount(null);
          setCustomAmount('');
          setIsRecurring(false);
          setAnimatedImpact(0);
          setCardForm({
            email: '',
            cardNumber: '',
            cardName: '',
            expiryMonth: '',
            expiryYear: '',
            cvv: ''
          });
        }, 5000);
      } else {
        setIsProcessing(false);
        setError(result.error || 'Unknown error occurred');
      }

    } catch (error) {
      console.error('Error processing donation:', error);
      setIsProcessing(false);
      setError('An error occurred while processing your donation. Please try again.');
    }
  };

  const buttonVariants = {
    idle: { scale: 1, boxShadow: "0 0 20px rgba(6, 182, 212, 0.3)" },
    hover: {
      scale: 1.05,
      boxShadow: "0 0 30px rgba(6, 182, 212, 0.6)",
      transition: { type: "spring" as const, stiffness: 300 },
    },
    tap: {
      scale: 0.95,
      boxShadow: "0 0 40px rgba(6, 182, 212, 0.8)",
    },
  };

  const cardVariants = {
    initial: { opacity: 0, y: 50 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const impactItems = [
    {
      key: "fish",
      value: impact.fish,
      label: "Fish Protected",
      icon: Fish,
      color: "text-cyan-400",
      unit: "for 1 month",
    },
    {
      key: "coral",
      value: impact.coral,
      label: "Coral Restored",
      icon: Coral,
      color: "text-pink-400",
      unit: "sq ft",
    },
    {
      key: "cleanup",
      value: impact.cleanup,
      label: "Plastic Removed",
      icon: Shield,
      color: "text-green-400",
      unit: "lbs",
    },
    {
      key: "habitat",
      value: impact.habitat,
      label: "Habitat Protected",
      icon: Waves,
      color: "text-teal-400",
      unit: "sq m",
    },
  ];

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

  return (
    <>
      <motion.div
        className="relative z-10 max-w-lg mx-auto"
        variants={cardVariants}
        initial="initial"
        animate="animate"
      >
        <div className="backdrop-blur-xl bg-white/10 border border-cyan-400/30 rounded-3xl p-8 shadow-2xl max-h-[82vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {!showPayment ? (
              <motion.div
                key="donation-form"
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header */}
                <div className="text-center mb-8">
                  <motion.div
                    className="inline-block mb-4"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Fish className="w-12 h-12 text-cyan-400 mx-auto" />
                  </motion.div>
                  <h1 className="text-3xl font-bold text-white mb-2 font-love-ya">
                    Adopt-A-Fin
                  </h1>
                  <p className="text-cyan-200 text-sm">
                    Help protect our ocean friends
                  </p>
                </div>

                {/* Donation amounts */}
                <div className="mb-6">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2 font-love-ya">
                    <Heart className="w-5 h-5 text-pink-400" />
                    Choose Your Impact
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {presetAmounts.map((amount) => (
                      <motion.button
                        key={amount}
                        className={`py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300 border-2 ${
                          selectedAmount === amount
                            ? "bg-cyan-500 border-cyan-400 text-white shadow-lg shadow-cyan-500/50"
                            : "bg-white/5 border-cyan-400/30 text-cyan-200 hover:border-cyan-400/60"
                        }`}
                        variants={buttonVariants}
                        initial="idle"
                        whileHover="hover"
                        whileTap="tap"
                        onClick={() => handleAmountSelect(amount)}
                      >
                        ${amount}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Custom amount input */}
                <div className="mb-6">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-300 font-semibold">
                      $
                    </span>
                    <input
                      type="number"
                      placeholder="Custom amount"
                      value={customAmount}
                      onChange={(e) => handleCustomAmountChange(e.target.value)}
                      className="w-full pl-8 pr-4 py-3 bg-white/5 border-2 border-cyan-400/30 rounded-xl text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Enhanced Impact Calculator */}
                <AnimatePresence>
                  {getCurrentAmount() > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-6 p-5 bg-gradient-to-br from-cyan-500/10 via-teal-500/10 to-blue-500/10 rounded-xl border border-cyan-400/20"
                    >
                      <h4 className="text-cyan-300 font-medium mb-4 flex items-center gap-2">
                        <Droplets className="w-4 h-4" />
                        Your Conservation Impact
                      </h4>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {impactItems.slice(0, 4).map((item) => (
                          <div
                            key={item.key}
                            className="text-center p-3 bg-white/5 rounded-lg border border-white/10"
                          >
                            <div className="flex items-center justify-center mb-2">
                              <item.icon className={`w-4 h-4 ${item.color}`} />
                            </div>
                            <motion.div
                              className={`text-lg font-bold ${item.color}`}
                              key={item.value}
                              initial={{ scale: 1.2 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              {Math.floor(item.value)}
                            </motion.div>
                            <div className="text-cyan-200 text-xs leading-tight">
                              {item.label}
                              {item.unit && (
                                <span className="block text-cyan-300/70">
                                  {item.unit}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Additional impact items */}
                      <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                        {impactItems.slice(4).map((item) => (
                          <div
                            key={item.key}
                            className="text-center p-3 bg-white/5 rounded-lg border border-white/10"
                          >
                            <div className="flex items-center justify-center mb-2">
                              <item.icon className={`w-4 h-4 ${item.color}`} />
                            </div>
                            <motion.div
                              className={`text-lg font-bold ${item.color}`}
                              key={item.value}
                              initial={{ scale: 1.2 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              {Math.floor(item.value)}
                            </motion.div>
                            <div className="text-cyan-200 text-xs leading-tight">
                              {item.label}
                              {item.unit && (
                                <span className="block text-cyan-300/70">
                                  {item.unit}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Recurring donation toggle */}
                <div className="mb-8">
                  <motion.div
                    className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-cyan-400/20"
                    whileHover={{
                      backgroundColor: "rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <motion.button
                      className={`w-12 h-6 rounded-full transition-all duration-300 flex items-center ${
                        isRecurring ? "bg-cyan-500" : "bg-gray-600"
                      }`}
                      onClick={() => setIsRecurring(!isRecurring)}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        className="w-5 h-5 bg-white rounded-full shadow-md"
                        animate={{ x: isRecurring ? 26 : 2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                    </motion.button>
                    <div>
                      <p className="text-white font-medium">Monthly Donation</p>
                      <p className="text-cyan-300 text-xs">
                        Ongoing ocean protection
                      </p>
                    </div>
                    <Waves className="w-5 h-5 text-cyan-400 ml-auto" />
                  </motion.div>
                </div>

                {/* Proceed button */}
                <motion.button
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold text-lg rounded-xl shadow-lg relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                  variants={buttonVariants}
                  initial="idle"
                  whileHover={getCurrentAmount() > 0 ? "hover" : "idle"}
                  whileTap={getCurrentAmount() > 0 ? "tap" : "idle"}
                  disabled={getCurrentAmount() === 0}
                  onClick={() => getCurrentAmount() > 0 && setShowPayment(true)}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Proceed to Payment
                  </span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="payment-form"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.3 }}
              >
                {/* Payment Header */}
                <div className="flex items-center mb-6">
                  <motion.button
                    className="p-2 rounded-lg bg-white/5 border border-cyan-400/30 text-cyan-400 hover:bg-white/10 transition-colors"
                    onClick={() => setShowPayment(false)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </motion.button>
                  <div className="ml-4">
                    <h2 className="text-xl font-bold text-white font-love-ya">
                      Payment Details
                    </h2>
                    <p className="text-cyan-200 text-sm">
                      ${getCurrentAmount().toFixed(2)}{" "}
                      {isRecurring ? "monthly" : "one-time"}
                    </p>
                  </div>
                </div>

                {/* Error Display */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl"
                  >
                    <p className="text-red-200 text-center text-sm">{error}</p>
                  </motion.div>
                )}

                {/* Credit Card Form */}
                <div className="space-y-4 mb-6">
                  {/* Email */}
                  <div>
                    <label className="block text-cyan-300 text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={cardForm.email}
                      onChange={(e) =>
                        handleCardFormChange("email", e.target.value)
                      }
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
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
                        max_length={19}
                        className="w-full px-4 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                      />
                      <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                    </div>
                  </div>

                  {/* Cardholder Name */}
                  <div>
                    <label className="block text-cyan-300 text-sm font-medium mb-2">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      value={cardForm.cardName}
                      onChange={(e) =>
                        handleCardFormChange("cardName", e.target.value)
                      }
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                    />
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
                        value={cardForm.expiryYear}
                        onChange={(e) =>
                          handleCardFormChange("expiryYear", e.target.value)
                        }
                        className="w-full px-3 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                      >
                        <option value="" className="bg-slate-800">
                          Year
                        </option>
                        {years.map((year) => (
                          <option
                            key={year}
                            value={year}
                            className="bg-slate-800"
                          >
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
                        value={cardForm.cvv}
                        onChange={(e) =>
                          handleCardFormChange(
                            "cvv",
                            e.target.value.replace(/\D/g, "").slice(0, 4)
                          )
                        }
                        placeholder="123"
                        max_length={4}
                        className="w-full px-3 py-3 bg-white/5 border border-cyan-400/30 rounded-lg text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Security Notice */}
                <div className="p-3 bg-green-500/10 border border-green-400/30 rounded-lg mb-6">
                  <div className="flex items-center gap-2 text-green-300 text-sm">
                    <Lock className="w-4 h-4" />
                    Your payment is secured with 256-bit SSL encryption
                  </div>
                </div>

                {/* Complete Payment Button */}
                <motion.button
                  className={`w-full py-4 font-bold text-lg rounded-xl shadow-lg relative overflow-hidden transition-all duration-300 ${
                    isFormValid() && !isProcessing
                      ? "bg-gradient-to-r from-green-500 to-teal-500 text-white hover:shadow-xl"
                      : "bg-gray-600 text-gray-400 cursor-not-allowed"
                  }`}
                  onClick={handlePayment}
                  disabled={!isFormValid() || isProcessing}
                  whileHover={
                    isFormValid() && !isProcessing ? { scale: 1.02 } : {}
                  }
                  whileTap={
                    isFormValid() && !isProcessing ? { scale: 0.98 } : {}
                  }
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center gap-3">
                      <motion.div
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      Processing Payment...
                    </div>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Lock className="w-5 h-5" />
                      Complete Payment - ${getCurrentAmount().toFixed(2)}
                    </span>
                  )}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal */}
            <motion.div
              className="relative bg-gradient-to-br from-cyan-900/90 to-teal-900/90 backdrop-blur-xl border border-cyan-400/30 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Success Icon */}
              <motion.div
                className="inline-block mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
              >
                <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
              </motion.div>

              {/* Success Message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-white mb-3 font-love-ya">
                  Thank You!
                </h2>
                <p className="text-cyan-200 mb-4">
                  Your ${getCurrentAmount().toFixed(2)}{" "}
                  {isRecurring ? "monthly " : ""}donation will make a real
                  difference in protecting our oceans.
                </p>

                {/* Impact Summary */}
                <div className="bg-white/10 rounded-xl p-4 mb-6">
                  <h3 className="text-cyan-300 font-medium mb-3 font-love-ya">
                    Your Impact:
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="text-center">
                      <div className="text-lg font-bold text-cyan-400">
                        {impact.fish}
                      </div>
                      <div className="text-cyan-200">Fish Protected</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-pink-400">
                        {impact.coral}
                      </div>
                      <div className="text-cyan-200">Coral Restored</div>
                    </div>
                  </div>
                </div>

                <p className="text-cyan-300 text-sm">
                  You&apos;ll receive a confirmation email shortly with your
                  donation receipt.
                </p>
              </motion.div>

              {/* Animated Fish */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 text-cyan-400"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Fish className="w-full h-full" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default DonationCard;
