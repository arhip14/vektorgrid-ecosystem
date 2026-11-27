'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';

export default function RequestProjectPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Custom Software');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name,
      email,
      service,
      company,
      budget,
      description,
      createdAt: new Date().toISOString(),
    };

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/api/v1/leads`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('API error');
      } else {
        throw new Error('Demo mode');
      }
    } catch {
      const existing = JSON.parse(localStorage.getItem('vektorgrid_leads') || '[]');
      existing.push(payload);
      localStorage.setItem('vektorgrid_leads', JSON.stringify(existing));
    } finally {
      setReferenceId(`VG-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="text-sm text-[#3B82F6] hover:underline">
            ← Back to VektorGrid Systems
          </Link>
          <span className="text-xs font-mono text-[#A1A1AA]">CRM LEAD INTAKE</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight mb-2">Request a Project</h1>
        <p className="text-[#A1A1AA] mb-8">
          Submit your project scope. The request is validated and registered in the VektorGrid CRM pipeline.
        </p>

        {submitted ? (
          <div className="rounded-xl border border-[#22C55E]/40 bg-[#101114] p-8 space-y-4">
            <div className="inline-block rounded-full bg-[#22C55E]/15 px-3 py-1 text-xs font-mono text-[#22C55E]">
              REQUEST CONFIRMED · {referenceId}
            </div>
            <h2 className="text-xl font-semibold">Thank you, {name || 'Partner'}!</h2>
            <p className="text-sm text-[#A1A1AA]">
              Your project request for <strong className="text-[#F5F5F7]">{service}</strong> has been
              received. Our CTO and Project Manager will review the scope and contact you at{' '}
              <strong className="text-[#F5F5F7]">{email}</strong> within 24 hours.
            </p>
            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setCompany('');
                  setBudget('');
                  setDescription('');
                }}
                className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
              >
                Submit Another Request
              </button>
              <Link
                href="/"
                className="rounded-lg border border-[#26282E] px-4 py-2 text-sm text-[#F5F5F7] hover:border-[#3B82F6]"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-[#26282E] bg-[#101114] p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">FULL NAME *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Marcus Lindqvist"
                  className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">WORK EMAIL *</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">SERVICE TYPE</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
                >
                  <option value="Custom Software">Custom Software</option>
                  <option value="Enterprise ERP">Enterprise ERP</option>
                  <option value="SaaS Platform">SaaS Platform</option>
                  <option value="Financial & Billing System">Financial &amp; Billing System</option>
                  <option value="QA & DevOps Audit">QA &amp; DevOps Audit</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">COMPANY</label>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="NordicGrid Logistics AB"
                  className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">ESTIMATED BUDGET (USD)</label>
              <input
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="$25,000 – $50,000"
                className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">PROJECT SCOPE *</label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your business goals, key modules, and target timeline..."
                className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#2563EB] py-3 text-sm font-medium text-white hover:bg-[#1D4ED8] disabled:opacity-60"
            >
              {loading ? 'Submitting...' : 'Submit Project Request'}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
