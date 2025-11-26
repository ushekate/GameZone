'use client';

import React, { useState } from 'react';
import { ChevronDown, Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import pbplayer from '@/lib/db';

export default function EmailVerification() {
  const [formData, setFormData] = useState({
    email: '',
  });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Create the student record
      await pbplayer.collection('users').create(formDataToSend);

      // Request OTP for the email
      const otpResult = await pbplayer.collection('users').requestOTP(formData.email);

      if (!otpResult.otpId) {
        throw new Error('Failed to generate OTP');
      }

      alert('Check your email for a 6-digit OTP.');

      // Redirect to OTP verification page
      router.push(
        `/players/signup/OTPVerification?email=${encodeURIComponent(formData.email)}&otpId=${encodeURIComponent(otpResult.otpId)}`
      );
    } catch (err) {
      console.error('Signup or OTP request failed:', err);
      alert('Signup failed: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-pink-300 to-purple-800">
      <div className="bg-white rounded-xl mx-4 my-5 md:w-[30%] sm:w-full max-w-5xl overflow-hidden">
        <div className="w-full text-black shadow-2xl px-8 py-4">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-purple-100 text-purple-700 p-2 rounded-full">🎓</div>
            <h2 className="text-xl font-bold ml-2">Email Verification</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2 text-black">
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="text-black w-full border rounded px-3 py-1 mt-1"
                required
              />
            </div>

            <button type="submit" className="w-full bg-purple-500 text-white py-1 rounded hover:bg-purple-600 transition">
              Sent OTP
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

