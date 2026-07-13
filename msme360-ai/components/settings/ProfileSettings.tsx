"use client";

import React from "react";
import { SettingsCard } from "./SettingsCard";
import { User, Upload, Camera } from "lucide-react";
import type { ProfileSettings } from "@/types/settings";

interface Props {
  data: ProfileSettings;
  onChange: (updates: Partial<ProfileSettings>) => void;
}

export function ProfileSettingsCard({ data, onChange }: Props) {
  return (
    <SettingsCard id="profile" title="Business Profile" description="Manage your business identity and contact details." icon={User}>
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Profile Picture Placeholder */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative w-32 h-32 rounded-full bg-gray-100 dark:bg-gray-800 border-4 border-white dark:border-gray-900 shadow-md flex items-center justify-center overflow-hidden group">
            {data.profilePictureUrl ? (
              <img src={data.profilePictureUrl} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl font-black text-gray-300 dark:text-gray-600">
                {data.businessOwner.charAt(0) || "U"}
              </span>
            )}
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <Camera className="w-6 h-6 text-white mb-1" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">Change</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center max-w-[120px]">Recommended: Square image, max 2MB</p>
        </div>

        {/* Fields */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
          <Field label="Business Owner" value={data.businessOwner} onChange={(v: string) => onChange({ businessOwner: v })} />
          <Field label="Business Name" value={data.businessName} onChange={(v: string) => onChange({ businessName: v })} />
          <Field label="Email Address" type="email" value={data.email} onChange={(v: string) => onChange({ email: v })} />
          <Field label="Phone Number" type="tel" value={data.phone} onChange={(v: string) => onChange({ phone: v })} />
          <Field label="GST Number" value={data.gstNumber} onChange={(v: string) => onChange({ gstNumber: v })} />
          <Field label="PAN Card" value={data.pan} onChange={(v: string) => onChange({ pan: v })} />
          <Field label="Industry" value={data.industry} onChange={(v: string) => onChange({ industry: v })} />
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Business Size</label>
            <select
              value={data.businessSize}
              onChange={e => onChange({ businessSize: e.target.value })}
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            >
              <option value="Micro Enterprise">Micro Enterprise</option>
              <option value="Small Enterprise">Small Enterprise</option>
              <option value="Medium Enterprise">Medium Enterprise</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <Field label="Registered Location" value={data.location} onChange={(v: string) => onChange({ location: v })} />
          </div>
        </div>
      </div>
    </SettingsCard>
  );
}

function Field({ label, type = "text", value, onChange }: any) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
      />
    </div>
  );
}
