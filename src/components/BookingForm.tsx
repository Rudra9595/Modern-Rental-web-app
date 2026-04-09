'use client';

import { useState } from 'react';
import { Calendar, Users, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface BookingFormProps {
  listingId: string;
  pricePerNight: number;
}

export default function BookingForm({ listingId, pricePerNight }: BookingFormProps) {
  const today = new Date().toISOString().split('T')[0];

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Calculate nights and total
  const nights =
    startDate && endDate
      ? Math.max(0, Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000))
      : 0;
  const total = nights * pricePerNight;

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!startDate || !endDate) {
      setError('Please select check-in and check-out dates.');
      return;
    }
    if (nights < 1) {
      setError('Check-out must be after check-in.');
      return;
    }

    setLoading(true);

    // Demo mode: fake booking, no DB call
    await new Promise((res) => setTimeout(res, 500));
    setLoading(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center">
        <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-gray-900 mb-1">You're booked!</h3>
        <p className="text-sm text-gray-500 mb-4">
          {nights} night{nights !== 1 ? 's' : ''} · {startDate} → {endDate}
        </p>
        <p className="text-2xl font-bold text-rose-600">${total}</p>
        <p className="text-xs text-gray-400 mt-1">total charged</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
      {/* Price header */}
      <div className="mb-5">
        <span className="text-2xl font-bold text-gray-900">${pricePerNight}</span>
        <span className="text-gray-500 text-sm ml-1">/ night</span>
      </div>

      <form onSubmit={handleBook} className="space-y-4">
        {/* Date pickers */}
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-2 divide-x divide-gray-200">
            {/* Check-in */}
            <div className="p-3">
              <label className="flex items-center gap-1 text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
                <Calendar className="h-3 w-3" /> Check-in
              </label>
              <input
                type="date"
                value={startDate}
                min={today}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  if (endDate && e.target.value >= endDate) setEndDate('');
                }}
                className="w-full text-sm text-gray-800 outline-none bg-transparent cursor-pointer"
              />
            </div>
            {/* Check-out */}
            <div className="p-3">
              <label className="flex items-center gap-1 text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
                <Calendar className="h-3 w-3" /> Check-out
              </label>
              <input
                type="date"
                value={endDate}
                min={startDate || today}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full text-sm text-gray-800 outline-none bg-transparent cursor-pointer"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="border-t border-gray-200 p-3">
            <label className="flex items-center gap-1 text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
              <Users className="h-3 w-3" /> Guests
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400 transition-colors text-lg leading-none"
              >
                −
              </button>
              <span className="text-sm font-medium text-gray-800 w-4 text-center">{guests}</span>
              <button
                type="button"
                onClick={() => setGuests(Math.min(16, guests + 1))}
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400 transition-colors text-lg leading-none"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-600 px-3 py-2.5 rounded-xl text-xs">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Price summary */}
        {nights > 0 && (
          <div className="bg-gray-50 rounded-xl p-3 space-y-1">
            <div className="flex justify-between text-sm text-gray-600">
              <span>${pricePerNight} × {nights} night{nights !== 1 ? 's' : ''}</span>
              <span>${total}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-gray-900 pt-1 border-t border-gray-200">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-rose-300 text-white font-bold py-3 rounded-xl transition-colors"
        >
          {loading ? 'Reserving…' : nights > 0 ? `Reserve · $${total}` : 'Reserve'}
        </button>
        <p className="text-xs text-center text-gray-400">You won&apos;t be charged yet</p>
      </form>
    </div>
  );
}
