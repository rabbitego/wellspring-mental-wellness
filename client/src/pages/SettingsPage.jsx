import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Check, ShieldCheck } from 'lucide-react';
import { updateProfile } from '../store/slices/authSlice';

export default function SettingsPage() {
  const { user, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: user?.name || '',
    wellnessGoal: user?.wellnessGoal || '',
    emergencyContact: user?.emergencyContact || '',
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(updateProfile(form));
    if (updateProfile.fulfilled.match(res)) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2600);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine">Preferences</p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-ink leading-none mt-1">
          Account <em className="italic text-pine">Settings</em>
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="editorial-card p-6 sm:p-8 space-y-5">
        <div>
          <label className="block text-xs font-semibold text-ink-soft mb-1.5">Display name</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink-soft mb-1.5">Email</label>
          <input
            type="email"
            disabled
            value={user?.email || ''}
            className="w-full px-4 py-2.5 rounded-xl bg-stoneSoft/70 border border-stoneLine text-sm text-ink-muted cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink-soft mb-1.5">
            Personal wellness focus
          </label>
          <input
            type="text"
            value={form.wellnessGoal}
            onChange={(e) => setForm({ ...form, wellnessGoal: e.target.value })}
            placeholder="e.g. Calmer mornings, consistent journaling, better sleep"
            className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink-soft mb-1.5">
            Trusted emergency contact <span className="font-normal text-ink-muted">(private note)</span>
          </label>
          <input
            type="text"
            value={form.emergencyContact}
            onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
            placeholder="Name & phone number of someone you trust"
            className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
            <ShieldCheck className="w-4 h-4 text-pine" /> Stored securely in your profile
          </span>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-pine">
                <Check className="w-3.5 h-3.5" /> Saved
              </span>
            )}
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-full bg-pine text-paper text-sm font-semibold hover:bg-pine-dark disabled:opacity-60"
            >
              {loading ? 'Saving…' : 'Save profile'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
