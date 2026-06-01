'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import { Address } from '@/context/CartContext';

interface AddressFormProps {
  initialAddress?: Partial<Address>;
  onAddressChange: (address: Address) => void;
  onCalculateDelivery?: (address: Address) => Promise<void>;
}

const DEMO_COORDINATES = { latitude: 28.7141, longitude: 77.1125 };

export default function AddressForm({ initialAddress, onAddressChange, onCalculateDelivery }: AddressFormProps) {
  const [form, setForm] = useState<Address>({
    fullName: initialAddress?.fullName || '',
    phone: initialAddress?.phone || '',
    flatHouseNo: initialAddress?.flatHouseNo || '',
    streetArea: initialAddress?.streetArea || '',
    landmark: initialAddress?.landmark || '',
    city: initialAddress?.city || '',
    state: initialAddress?.state || '',
    pincode: initialAddress?.pincode || '',
    latitude: initialAddress?.latitude ?? DEMO_COORDINATES.latitude,
    longitude: initialAddress?.longitude ?? DEMO_COORDINATES.longitude,
    isDefault: initialAddress?.isDefault ?? false,
  });
  const [calculatingDelivery, setCalculatingDelivery] = useState(false);
  const [useGPS, setUseGPS] = useState(false);
  const [gpsStatus, setGpsStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    onAddressChange(updated);
  };

  const handleGetGPS = () => {
    if (!navigator.geolocation) {
      setGpsStatus('GPS not supported by this browser. Using demo coordinates.');
      return;
    }
    setGpsStatus('Detecting your location...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const updated = {
          ...form,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        setForm(updated);
        onAddressChange(updated);
        setGpsStatus(`Location detected: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
        setUseGPS(true);
      },
      () => {
        setGpsStatus('Could not get location. Using demo coordinates instead.');
      }
    );
  };

  const handleCalculate = async () => {
    if (!form.fullName || !form.phone || !form.flatHouseNo || !form.streetArea || !form.city || !form.pincode) {
      return;
    }
    if (onCalculateDelivery) {
      setCalculatingDelivery(true);
      await onCalculateDelivery(form);
      setCalculatingDelivery(false);
    }
  };

  const fields = [
    { name: 'fullName', label: 'Full Name', placeholder: 'Enter your full name', type: 'text', required: true },
    { name: 'phone', label: 'Phone Number', placeholder: '10-digit mobile number', type: 'tel', required: true },
    { name: 'flatHouseNo', label: 'House / Flat No.', placeholder: 'House no., Building, Floor', type: 'text', required: true },
    { name: 'streetArea', label: 'Street / Colony / Area', placeholder: 'Street name or colony', type: 'text', required: true },
    { name: 'landmark', label: 'Landmark (Optional)', placeholder: 'Near hospital, park, etc.', type: 'text', required: false },
    { name: 'city', label: 'City', placeholder: 'City', type: 'text', required: true },
    { name: 'state', label: 'State', placeholder: 'State', type: 'text', required: true },
    { name: 'pincode', label: 'PIN Code', placeholder: '6-digit PIN code', type: 'text', required: true },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div key={field.name} className={field.name === 'streetArea' || field.name === 'landmark' ? 'sm:col-span-2' : ''}>
            <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
              {field.label}{field.required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
            <input
              type={field.type}
              name={field.name}
              value={(form as any)[field.name] || ''}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>
        ))}
      </div>

      {/* GPS Location */}
      <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
              <MapPin size={13} />
              Location for Delivery Calculation
            </p>
            <p className="text-[10px] text-blue-500 mt-0.5">
              {useGPS
                ? `GPS: ${form.latitude?.toFixed(4)}, ${form.longitude?.toFixed(4)}`
                : `Demo coordinates used (${DEMO_COORDINATES.latitude}, ${DEMO_COORDINATES.longitude})`}
            </p>
            {gpsStatus && <p className="text-[10px] text-blue-600 mt-0.5 font-medium">{gpsStatus}</p>}
          </div>
          <button
            type="button"
            onClick={handleGetGPS}
            className="text-xs font-bold text-blue-700 border border-blue-200 bg-white hover:bg-blue-100 px-3 py-1.5 rounded-lg transition"
          >
            Use GPS
          </button>
        </div>
      </div>

      {/* Calculate Delivery Button */}
      <button
        type="button"
        onClick={handleCalculate}
        disabled={calculatingDelivery}
        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-green-500 text-green-700 font-bold rounded-xl hover:bg-green-50 transition text-sm disabled:opacity-60"
      >
        {calculatingDelivery
          ? <><Loader2 size={16} className="animate-spin" /> Calculating...</>
          : <><MapPin size={16} /> Check Delivery & Charges</>}
      </button>
    </div>
  );
}
