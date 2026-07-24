'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowLeft, RotateCcw, MessageCircle, Trophy, Sprout } from 'lucide-react';
import Link from 'next/link';
import { PredictionOutput, CropResult } from '@/types';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const cropEmojis: Record<string, string> = {
  'Rice': '🌾',
  'Wheat': '🌾',
  'Maize': '🌽',
  'Cotton': '🧶',
  'Sugarcane': '🎋',
  'Groundnut': '🥜',
  'Coconut': '🥥',
  'Banana': '🍌',
  'Tomato': '🍅',
  'Onion': '🧅',
  'Carrot': '🥕',
  'Brinjal': '🍆',
  'Ragi': '🌾',
  'Tur Dal': '🫘',
};

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<PredictionOutput | null>(null);

  useEffect(() => {
    const storedResult = sessionStorage.getItem('predictionResult');
    if (storedResult) {
      setResult(JSON.parse(storedResult));
    } else {
      router.push('/input');
    }
  }, [router]);

  if (!result) {
    return (
      <div className="neu-page min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  const chartData = {
    labels: result.top_crops.map(c => c.crop),
    datasets: [
      {
        label: 'Confidence Score (%)',
        data: result.top_crops.map(c => c.confidence),
        backgroundColor: [
          'rgba(76, 175, 80, 0.8)',
          'rgba(129, 199, 132, 0.8)',
          'rgba(165, 214, 167, 0.8)',
          'rgba(200, 230, 201, 0.8)',
          'rgba(232, 245, 233, 0.8)',
        ],
        borderColor: [
          'rgba(76, 175, 80, 1)',
          'rgba(129, 199, 132, 1)',
          'rgba(165, 214, 167, 1)',
          'rgba(200, 230, 201, 1)',
          'rgba(232, 245, 233, 1)',
        ],
        borderWidth: 2,
        borderRadius: 12,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(46, 125, 50, 0.9)',
        padding: 12,
        cornerRadius: 8,
        titleFont: { size: 14, weight: 'bold' as const },
        bodyFont: { size: 13 },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: (value: string | number) => `${value}%`,
          color: '#2e7d32',
        },
        grid: {
          color: 'rgba(200, 230, 201, 0.5)',
        },
      },
      x: {
        ticks: {
          color: '#2e7d32',
          font: { weight: 'bold' as const },
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="neu-page min-h-screen p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center">
            <Link href="/input">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="neu-raised p-3 rounded-full"
              >
                <ArrowLeft className="w-5 h-5 text-green-700" />
              </motion.button>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-green-800 ml-4">
              Top Crop Recommendations
            </h1>
          </div>
        </motion.div>

        {/* Best Crop Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="neu-card mb-8 text-center relative overflow-hidden"
        >
          <div className="absolute top-4 right-4">
            <Trophy className="w-8 h-8 text-yellow-500" />
          </div>
          <p className="text-green-600 mb-2">Best Recommended Crop</p>
          <div className="text-6xl mb-2">{cropEmojis[result.top_crops[0].crop] || '🌱'}</div>
          <h2 className="text-4xl font-bold text-green-800 mb-2">{result.top_crops[0].crop}</h2>
          <div className="neu-inset inline-block px-6 py-2 rounded-full">
            <span className="text-2xl font-bold text-green-700">
              {result.top_crops[0].confidence.toFixed(1)}%
            </span>
            <span className="text-green-600 ml-2">confidence</span>
          </div>
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="neu-card mb-8"
        >
          <h3 className="text-xl font-bold text-green-800 mb-6 text-center">Confidence Comparison</h3>
          <div className="h-64 sm:h-80">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </motion.div>

        {/* All Crops Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8"
        >
          {result.top_crops.map((crop, index) => (
            <motion.div
              key={crop.crop}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className={`neu-raised p-4 text-center ${index === 0 ? 'ring-2 ring-yellow-400' : ''}`}
            >
              <div className="text-3xl mb-2">{cropEmojis[crop.crop] || '🌱'}</div>
              <p className="font-semibold text-green-800 text-sm">{crop.crop}</p>
              <p className="text-green-600 text-sm">{crop.confidence.toFixed(1)}%</p>
              {index === 0 && (
                <span className="text-xs text-yellow-600 font-bold">BEST</span>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/input" className="flex-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="neu-button w-full flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              New Prediction
            </motion.button>
          </Link>
          <Link href="/chatbot" className="flex-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="neu-button w-full flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Ask AI Assistant
            </motion.button>
          </Link>
        </motion.div>

        {/* Input Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="neu-card mt-8"
        >
          <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
            <Sprout className="w-5 h-5" />
            Input Summary
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div className="neu-inset p-3 rounded-lg">
              <span className="text-green-500 block">Nitrogen</span>
              <span className="text-green-800 font-semibold">{result.input_data.nitrogen} mg/kg</span>
            </div>
            <div className="neu-inset p-3 rounded-lg">
              <span className="text-green-500 block">Phosphorus</span>
              <span className="text-green-800 font-semibold">{result.input_data.phosphorus} mg/kg</span>
            </div>
            <div className="neu-inset p-3 rounded-lg">
              <span className="text-green-500 block">Potassium</span>
              <span className="text-green-800 font-semibold">{result.input_data.potassium} mg/kg</span>
            </div>
            <div className="neu-inset p-3 rounded-lg">
              <span className="text-green-500 block">pH</span>
              <span className="text-green-800 font-semibold">{result.input_data.ph}</span>
            </div>
            <div className="neu-inset p-3 rounded-lg">
              <span className="text-green-500 block">Temperature</span>
              <span className="text-green-800 font-semibold">{result.input_data.temperature}°C</span>
            </div>
            <div className="neu-inset p-3 rounded-lg">
              <span className="text-green-500 block">Humidity</span>
              <span className="text-green-800 font-semibold">{result.input_data.humidity}%</span>
            </div>
            <div className="neu-inset p-3 rounded-lg">
              <span className="text-green-500 block">Rainfall</span>
              <span className="text-green-800 font-semibold">{result.input_data.rainfall} mm</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
