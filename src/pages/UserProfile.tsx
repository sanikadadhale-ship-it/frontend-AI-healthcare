import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User as UserIcon, Heart, Shield, Server, CheckCircle2, AlertCircle, Save, Phone, Activity, Camera, Upload, Image as ImageIcon, X, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=300&q=80',
];

export const UserProfile: React.FC = () => {
  const { user, updateProfile, apiConfig, updateApiConfig, testFastApiConnection, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [bloodType, setBloodType] = useState(user?.bloodType || 'O+');
  const [age, setAge] = useState(user?.age || 34);
  const [heightCm, setHeightCm] = useState(user?.heightCm || 168);
  const [weightKg, setWeightKg] = useState(user?.weightKg || 64);
  const [allergiesText, setAllergiesText] = useState((user?.allergies || []).join(', '));
  const [conditionsText, setConditionsText] = useState((user?.chronicConditions || []).join(', '));
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [photoSavedSuccess, setPhotoSavedSuccess] = useState(false);

  // Profile photo state & modal
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || PRESET_AVATARS[0]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fastApiUrl, setFastApiUrl] = useState(apiConfig.fastApiBaseUrl);
  const [testingStatus, setTestingStatus] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size is too large. Please select an image under 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          const base64Url = reader.result as string;
          setSelectedAvatar(base64Url);
          updateProfile({ avatar: base64Url });
          setPhotoSavedSuccess(true);
          setIsPhotoModalOpen(false);
          setTimeout(() => setPhotoSavedSuccess(false), 3500);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveSelectedAvatar = (avatarUrl: string) => {
    setSelectedAvatar(avatarUrl);
    updateProfile({ avatar: avatarUrl });
    setPhotoSavedSuccess(true);
    setIsPhotoModalOpen(false);
    setTimeout(() => setPhotoSavedSuccess(false), 3500);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      bloodType,
      age: Number(age),
      heightCm: Number(heightCm),
      weightKg: Number(weightKg),
      allergies: allergiesText.split(',').map((s) => s.trim()).filter(Boolean),
      chronicConditions: conditionsText.split(',').map((s) => s.trim()).filter(Boolean),
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleTestFastApi = async () => {
    setTestingStatus('Testing...');
    updateApiConfig({ fastApiBaseUrl: fastApiUrl });
    const res = await testFastApiConnection();
    setTestingStatus(res.message);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Photo Save Notification Banner */}
      {photoSavedSuccess && (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-bold text-emerald-900 shadow-sm dark:bg-emerald-950/80 dark:text-emerald-200 dark:border-emerald-800 animate-fadeIn">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>Profile photo updated successfully! Your avatar is now updated across MediMind AI.</span>
        </div>
      )}

      {/* Top Banner with Profile Photo & Camera Overlay */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-5">
          {/* Avatar Container with Hover Camera Overlay */}
          <div className="relative group cursor-pointer" onClick={() => setIsPhotoModalOpen(true)}>
            <img
              src={user?.avatar || PRESET_AVATARS[0]}
              alt={user?.name}
              className="h-20 w-20 rounded-2xl object-cover ring-4 ring-emerald-500/30 shadow-md group-hover:opacity-90 transition-all"
            />
            <div className="absolute inset-0 rounded-2xl bg-slate-900/50 backdrop-blur-xs flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="h-6 w-6 text-emerald-400 animate-pulse" />
              <span className="text-[9px] font-bold mt-0.5">Change</span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsPhotoModalOpen(true);
              }}
              className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md hover:bg-emerald-500 transition-transform active:scale-95 border-2 border-white dark:border-slate-900"
              title="Change Profile Photo"
            >
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900 dark:text-white">
                {user?.name || 'Alex Morgan'}
              </h1>
              <Heart className="h-5 w-5 text-emerald-500 fill-emerald-500" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {user?.email} • Patient ID: {user?.id}
            </p>
            <button
              type="button"
              onClick={() => setIsPhotoModalOpen(true)}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
            >
              <Camera className="h-3.5 w-3.5" />
              Change Profile Photo / प्रोफाइल फोटो बदलें
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-2xl bg-rose-50 border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-900/40 flex items-center gap-1">
            🩸 Blood Type {user?.bloodType || 'O+'}
          </span>
          <span className="rounded-2xl bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-900/40 flex items-center gap-1">
            💚 Active Care
          </span>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="rounded-2xl bg-rose-600 hover:bg-rose-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Profile Form */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Medical & Biometric Profile
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Your physiological details are used by MediMind AI to tailor clinical risk assessments.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-3.5 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Profile updated successfully!</span>
          </div>
        )}

        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Blood Group
              </label>
              <select
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Age (Years)
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Height (cm) & Weight (kg)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  placeholder="Height cm"
                  className="w-1/2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <input
                  type="number"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  placeholder="Weight kg"
                  className="w-1/2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Known Allergies (Comma separated)
            </label>
            <input
              type="text"
              value={allergiesText}
              onChange={(e) => setAllergiesText(e.target.value)}
              placeholder="e.g. Penicillin, Peanuts"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Chronic Conditions
            </label>
            <input
              type="text"
              value={conditionsText}
              onChange={(e) => setConditionsText(e.target.value)}
              placeholder="e.g. Mild Asthma, Seasonal Allergies"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all"
            >
              <Save className="h-4 w-4" />
              Save Health Profile
            </button>
          </div>
        </form>
      </div>

      {/* FastAPI Integration Configuration Box */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
          <Server className="h-5 w-5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            FastAPI Server Connection Settings
          </h2>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              FastAPI Endpoint URL
            </label>
            <input
              type="text"
              value={fastApiUrl}
              onChange={(e) => setFastApiUrl(e.target.value)}
              placeholder="http://localhost:8000"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white font-mono"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleTestFastApi}
              className="rounded-xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Ping FastAPI Health Endpoint
            </button>

            <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={apiConfig.useFastApi}
                onChange={(e) => updateApiConfig({ useFastApi: e.target.checked })}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
              />
              Enable FastAPI Mode
            </label>
          </div>

          {testingStatus && (
            <div className="rounded-xl bg-slate-100 p-3 text-xs text-slate-800 dark:bg-slate-800 dark:text-slate-200">
              {testingStatus}
            </div>
          )}
        </div>
      </div>

      {/* Profile Photo Change Modal */}
      {isPhotoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <Camera className="h-4 w-4" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Change Profile Photo
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Current Selected Avatar Preview */}
            <div className="flex flex-col items-center justify-center text-center space-y-2">
              <img
                src={selectedAvatar}
                alt="Selected Avatar Preview"
                className="h-24 w-24 rounded-2xl object-cover ring-4 ring-emerald-500/40 shadow-lg"
              />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Avatar Preview
              </p>
            </div>

            {/* Option 1: Upload File */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                1. Upload Photo from Device / कंप्यूटर से फोटो चुनें
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/50 p-3.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60 transition-all cursor-pointer"
              >
                <Upload className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Browse & Upload Image File (JPG, PNG, WebP)
              </button>
            </div>

            {/* Option 2: Select from Presets */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                2. Or Select a Preset Medical Avatar
              </label>
              <div className="grid grid-cols-6 gap-2">
                {PRESET_AVATARS.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedAvatar(url)}
                    className={`relative overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                      selectedAvatar === url
                        ? 'border-emerald-500 ring-2 ring-emerald-500/40 scale-105'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt={`Preset ${idx + 1}`} className="h-12 w-12 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Option 3: Custom Image URL */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                3. Or Paste Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={customAvatarUrl}
                  onChange={(e) => setCustomAvatarUrl(e.target.value)}
                  placeholder="https://example.com/my-photo.jpg"
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (customAvatarUrl.trim()) {
                      setSelectedAvatar(customAvatarUrl.trim());
                    }
                  }}
                  className="rounded-xl bg-slate-200 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleSaveSelectedAvatar(selectedAvatar)}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-extrabold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-500 transition-all cursor-pointer"
              >
                <Save className="h-4 w-4" />
                Save New Profile Photo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
