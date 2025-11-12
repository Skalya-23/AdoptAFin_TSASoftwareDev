import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, ArrowRight, AlertCircle, X } from 'lucide-react';

interface LocationStepProps {
  formData: any;
  setFormData: (data: any) => void;
  onNext: () => void;
}

export default function LocationStep({ formData, setFormData, onNext }: LocationStepProps) {
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [showErrorModal, setShowErrorModal] = useState(false);

  const getLocationErrorMessage = (error: GeolocationPositionError) => {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        return {
          title: "Location Access Denied",
          message: "You've blocked location access for this site. To enable it:",
          steps: [
            "Click the location icon in your browser's address bar",
            "Select 'Allow' for location permissions",
            "Refresh the page and try again"
          ],
          fallback: "Or enter your coordinates manually below."
        };
      case error.POSITION_UNAVAILABLE:
        return {
          title: "Location Unavailable",
          message: "Your device couldn't determine your current location. This might be due to:",
          steps: [
            "Poor GPS signal (try moving to an open area)",
            "Location services being disabled on your device",
            "Network connectivity issues"
          ],
          fallback: "Please enter your coordinates manually below."
        };
      case error.TIMEOUT:
        return {
          title: "Location Request Timed Out",
          message: "The location request took too long. This could be because:",
          steps: [
            "Weak GPS signal",
            "Network connectivity issues",
            "Device location services are slow to respond"
          ],
          fallback: "Try again or enter your coordinates manually below."
        };
      default:
        return {
          title: "Location Error",
          message: "Unable to retrieve your location due to an unknown error. Please check your cookies and turn on your location services.",
          steps: [],
          fallback: "Please enter your coordinates manually below."
        };
    }
  };

  const getCurrentLocation = () => {
    setIsLoadingLocation(true);
    setLocationError('');
    setShowErrorModal(false);

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser. Please enter coordinates manually.');
      setIsLoadingLocation(false);
      return;
    }

    const options = {
      enableHighAccuracy: true,
      timeout: 10000, // 10 seconds
      maximumAge: 300000 // 5 minutes
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData({
          ...formData,
          location: {
            ...formData.location,
            lat: latitude,
            lng: longitude,
          }
        });
        setIsLoadingLocation(false);
        
        // Reverse geocoding (simplified)
        fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`)
          .then(response => response.json())
          .then(data => {
            setFormData(prev => ({
              ...prev,
              location: {
                ...prev.location,
                address: `${data.city || data.locality || 'Unknown'}, ${data.countryName || 'Unknown'}`,
              }
            }));
          })
          .catch(() => {
            setFormData(prev => ({
              ...prev,
              location: {
                ...prev.location,
                address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
              }
            }));
          });
      },
      (error) => {
        const errorInfo = getLocationErrorMessage(error);
        setLocationError(errorInfo.title);
        setShowErrorModal(true);
        setIsLoadingLocation(false);
      },
      options
    );
  };

  const ErrorModal = () => {
    if (!showErrorModal || !locationError) return null;

    const errorInfo = getLocationErrorMessage({ code: 1 } as GeolocationPositionError); // Default to permission denied for demo

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={() => setShowErrorModal(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-gradient-to-br from-ocean-800/95 to-ocean-900/95 backdrop-blur-xl rounded-2xl p-6 max-w-md w-full border border-white/10 shadow-2xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-coral-500/20 rounded-lg">
                <AlertCircle className="text-coral-400" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {errorInfo.title}
              </h3>
            </div>
            <button
              onClick={() => setShowErrorModal(false)}
              className="text-ocean-400 hover:text-white transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-ocean-300 text-sm leading-relaxed">
              {errorInfo.message}
            </p>

            {errorInfo.steps.length > 0 && (
              <div className="space-y-2">
                {errorInfo.steps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-teal-500/20 rounded-full flex items-center justify-center mt-0.5">
                      <span className="text-teal-400 text-xs font-semibold">
                        {index + 1}
                      </span>
                    </div>
                    <p className="text-ocean-300 text-sm">{step}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="p-3 bg-teal-500/10 rounded-lg border border-teal-500/20">
              <p className="text-teal-300 text-sm">
                💡 {errorInfo.fallback}
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  setShowErrorModal(false);
                  getCurrentLocation();
                }}
                className="flex-1 bg-teal-500/20 hover:bg-teal-500/30 px-4 py-2 rounded-lg text-teal-300 border border-teal-500/30 transition-colors text-sm font-medium"
              >
                Try Again
              </button>
              <button
                onClick={() => setShowErrorModal(false)}
                className="flex-1 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-white border border-white/20 transition-colors text-sm font-medium"
              >
                Enter Manually
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  const isValid = formData.location.lat && formData.location.lng;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-white mb-2">
          Location & Time
        </h2>
        <p className="text-ocean-300">
          Specify where and when you observed the noise. Precise location data helps contextualize 
          your observations with environmental conditions.
        </p>
      </div>

      <div className="space-y-6">
        {/* Current Location */}
        <div>
          <label className="block text-sm font-medium text-ocean-300 mb-3">
            Recording Location
          </label>
          
          <div className="flex gap-4">
            <motion.button
              type="button"
              onClick={getCurrentLocation}
              disabled={isLoadingLocation}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 bg-teal-500/20 hover:bg-teal-500/30 disabled:bg-teal-500/10 px-4 py-3 rounded-lg text-teal-300 border border-teal-500/30 transition-colors disabled:opacity-50"
            >
              {isLoadingLocation ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Navigation size={20} />
                </motion.div>
              ) : (
                <MapPin size={20} />
              )}
              <span>
                {isLoadingLocation ? 'Getting Location...' : 'Use Current Location'}
              </span>
            </motion.button>
          </div>

          {locationError && !showErrorModal && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 p-3 bg-coral-500/10 rounded-lg border border-coral-500/20 flex items-start gap-3"
            >
              <AlertCircle size={16} className="text-coral-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-coral-400 text-sm font-medium">{locationError}</p>
                <button
                  onClick={() => setShowErrorModal(true)}
                  className="text-coral-300 hover:text-coral-200 text-xs underline mt-1"
                >
                  View details and solutions
                </button>
              </div>
            </motion.div>
          )}

          {formData.location.address && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 p-3 bg-teal-500/10 rounded-lg border border-teal-500/20"
            >
              <div className="flex items-center gap-2 text-teal-300">
                <MapPin size={16} />
                <span className="text-sm">{formData.location.address}</span>
              </div>
              {formData.location.lat && formData.location.lng && (
                <div className="text-xs text-ocean-400 mt-1">
                  {formData.location.lat.toFixed(6)}, {formData.location.lng.toFixed(6)}
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Manual Location Input */}
        <div>
          <label className="block text-sm font-medium text-ocean-300 mb-2">
            Or Enter Manually
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="number"
                step="any"
                placeholder="Latitude (e.g., 40.7128)"
                value={formData.location.lat || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  location: {
                    ...formData.location,
                    lat: parseFloat(e.target.value) || null,
                  }
                })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-ocean-400 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors"
              />
            </div>
            <div>
              <input
                type="number"
                step="any"
                placeholder="Longitude (e.g., -74.0060)"
                value={formData.location.lng || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  location: {
                    ...formData.location,
                    lng: parseFloat(e.target.value) || null,
                  }
                })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-ocean-400 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors"
              />
            </div>
          </div>
          <p className="text-xs text-ocean-400 mt-2">
            💡 Tip: You can find coordinates by searching your location on Google Maps and clicking on the map.
          </p>
        </div>

        {/* Timestamp */}
        <div>
          <label className="block text-sm font-medium text-ocean-300 mb-2">
            Recording Time
          </label>
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/20">
            <Clock size={20} className="text-ocean-400" />
            <input
              type="datetime-local"
              value={formData.timestamp.toISOString().slice(0, 16)}
              onChange={(e) => setFormData({
                ...formData,
                timestamp: new Date(e.target.value),
              })}
              className="flex-1 bg-transparent text-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Next Button */}
      <div className="flex justify-end mt-8">
        <motion.button
          onClick={onNext}
          disabled={!isValid}
          whileHover={isValid ? { scale: 1.05 } : {}}
          whileTap={isValid ? { scale: 0.95 } : {}}
          className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 disabled:from-ocean-700 disabled:to-ocean-800 px-6 py-3 rounded-full text-white font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Continue</span>
          <ArrowRight size={20} />
        </motion.button>
      </div>

      {/* Error Modal */}
      <ErrorModal />
    </div>
  );
}