'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Loader2, Droplets, Thermometer, CloudRain, FlaskConical } from 'lucide-react';
import Link from 'next/link';
import { predictCrops, RateLimitError } from '@/lib/api';
import { PredictionInput } from '@/types';

interface FormData {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  temperature: number;
  humidity: number;
  rainfall: number;
}

export default function InputPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    nitrogen: 100,
    phosphorus: 50,
    potassium: 150,
    ph: 7.0,
    temperature: 25,
    humidity: 60,
    rainfall: 800,
  });

  const handleSliderChange = (field: keyof FormData, value: number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const input: PredictionInput = {
        nitrogen: formData.nitrogen,
        phosphorus: formData.phosphorus,
        potassium: formData.potassium,
        ph: formData.ph,
        temperature: formData.temperature,
        humidity: formData.humidity,
        rainfall: formData.rainfall,
      };

      const result = await predictCrops(input);
      
      // Store result in sessionStorage for results page
      sessionStorage.setItem('predictionResult', JSON.stringify(result));
      router.push('/results');
    } catch (error) {
      console.error('Prediction error:', error);
      
      let errorMessage = 'Failed to get prediction. Please try again.';
      
      if (error instanceof RateLimitError) {
        errorMessage = '⏱️ Rate Limit Exceeded\n\n' + error.message + '\n\nPlease wait a moment before trying again.';
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const sliderConfigs = [
    { 
      field: 'nitrogen' as const, 
      label: 'Nitrogen (N)', 
      icon: FlaskConical,
      min: 0, 
      max: 500, 
      unit: 'mg/kg',
      description: 'Essential for leaf growth'
    },
    { 
      field: 'phosphorus' as const, 
      label: 'Phosphorus (P)', 
      icon: FlaskConical,
      min: 0, 
      max: 200, 
      unit: 'mg/kg',
      description: 'Important for root development'
    },
    { 
      field: 'potassium' as const, 
      label: 'Potassium (K)', 
      icon: FlaskConical,
      min: 0, 
      max: 500, 
      unit: 'mg/kg',
      description: 'Critical for plant health'
    },
    { 
      field: 'ph' as const, 
      label: 'Soil pH', 
      icon: Droplets,
      min: 0, 
      max: 14, 
      unit: '',
      step: 0.1,
      description: 'Acidity/Alkalinity level'
    },
    { 
      field: 'temperature' as const, 
      label: 'Temperature', 
      icon: Thermometer,
      min: 0, 
      max: 50, 
      unit: '°C',
      description: 'Average temperature'
    },
    { 
      field: 'humidity' as const, 
      label: 'Humidity', 
      icon: CloudRain,
      min: 0, 
      max: 100, 
      unit: '%',
      description: 'Relative humidity'
    },
    { 
      field: 'rainfall' as const, 
      label: 'Rainfall', 
      icon: CloudRain,
      min: 0, 
      max: 2000, 
      unit: 'mm',
      description: 'Annual rainfall'
    },
  ];

  return (
    <div className="neu-page min-h-screen p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mb-8"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="neu-raised p-3 rounded-full"
            >
              <ArrowLeft className="w-5 h-5 text-green-700" />
            </motion.button>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-green-800 ml-4">
            Enter Soil & Weather Data
          </h1>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="neu-card space-y-6"
        >
          <p className="text-green-600 text-center mb-6">
            Adjust the sliders to match your field conditions
          </p>

          {sliderConfigs.map((config, index) => (
            <motion.div
              key={config.field}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="neu-raised w-10 h-10 flex items-center justify-center rounded-full">
                    <config.icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <label className="text-green-800 font-semibold block">
                      {config.label}
                    </label>
                    <span className="text-xs text-green-500">{config.description}</span>
                  </div>
                </div>
                <div className="neu-inset px-4 py-2 rounded-lg">
                  <span className="text-green-800 font-bold">
                    {formData[config.field]}{config.unit}
                  </span>
                </div>
              </div>
              
              <div className="neu-slider-track relative">
                <input
                  type="range"
                  min={config.min}
                  max={config.max}
                  step={config.step || 1}
                  value={formData[config.field]}
                  onChange={(e) => handleSliderChange(config.field, parseFloat(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div 
                  className="h-full bg-gradient-to-r from-green-300 to-green-500 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${((formData[config.field] - config.min) / (config.max - config.min)) * 100}%` 
                  }}
                />
                <div 
                  className="neu-slider-thumb absolute top-1/2 -translate-y-1/2"
                  style={{ 
                    left: `${((formData[config.field] - config.min) / (config.max - config.min)) * 100}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                />
              </div>
              
              <div className="flex justify-between text-xs text-green-400">
                <span>{config.min}{config.unit}</span>
                <span>{config.max}{config.unit}</span>
              </div>
            </motion.div>
          ))}

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="pt-6"
          >
            <button
              type="submit"
              disabled={loading}
              className="neu-button w-full text-lg flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Get Recommendations
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </motion.div>
        </motion.form>
      </div>
    </div>
  );
}
