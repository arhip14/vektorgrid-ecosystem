'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Lead = {
  name?: string;
  email?: string;
  service?: string;
  company?: string;
  budget?: string;
  description?: string;
  createdAt?: string;
};

export default function ClientDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<'live' | 'demo'>('demo');
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    let active = true;

    async function init() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (apiUrl) {
          const res = await fetch(`${apiUrl}/api/v1/auth/me`, { credentials: 'include' });
          if (res.ok && active) {
            setMode('live');
          }
        }
      } catch {
        // Fallback to demo workspace when local backend is offline
      } finally {
        if (active) {
          try {
            const saved = JSON.parse(localStorage.getItem('vektorgrid_leads') || '[]');
            setLeads(Array.isArray(saved) ? saved : []);
          } catch {
            setLeads([]);
          }
          setLoading(false);
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] flex items-center justify-center">
        <p className="font-mono text-sm text-[#A1A1AA]">Loading workspace...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] px-6 py-12">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#26282E] pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#3B82F6]">
              <span>VEKTORGRID CLIENT PORTAL</span>
              <span>·</span>
              <span className="text-[#22C55E]">
                {mode === 'live' ? 'LIVE SESSION' : 'DEMO WORKSPACE (NORDICGRID AB)'}
              </span>
            </div>
            <h1 className="text-2xl font-semibold mt-1">B2B Energy Billing Platform</h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="/request-project"
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
            >
              + New Request
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-[#26282E] px-4 py-2 text-sm text-[#F5F5F7] hover:border-[#3B82F6]"
            >
              Home
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#26282E] bg-[#101114] p-5">
            <div className="text-xs font-mono text-[#A1A1AA]">CONTRACT VALUE</div>
            <div className="text-2xl font-semibold mt-2">$34,960</div>
            <div className="text-xs text-[#22C55E] mt-1">Fixed Milestone</div>
          </div>
          <div className="rounded-xl border border-[#26282E] bg-[#101114] p-5">
            <div className="text-xs font-mono text-[#A1A1AA]">CURRENT SPRINT</div>
            <div className="text-2xl font-semibold mt-2">Sprint 2 / 4</div>
            <div className="text-xs text-[#3B82F6] mt-1">Core Entities &amp; CRM</div>
          </div>
          <div className="rounded-xl border border-[#26282E] bg-[#101114] p-5">
            <div className="text-xs font-mono text-[#A1A1AA]">PAID MILESTONES</div>
            <div className="text-2xl font-semibold mt-2">$10,488</div>
            <div className="text-xs text-[#A1A1AA] mt-1">30% Kickoff Paid</div>
          </div>
          <div className="rounded-xl border border-[#26282E] bg-[#101114] p-5">
            <div className="text-xs font-mono text-[#A1A1AA]">TEAM ALLOCATED</div>
            <div className="text-2xl font-semibold mt-2">5 Engineers</div>
            <div className="text-xs text-[#A1A1AA] mt-1">CTO, PM, BE, FE, QA</div>
          </div>
        </div>

        <section className="rounded-xl border border-[#26282E] bg-[#101114] p-6">
          <h2 className="text-lg font-semibold mb-4">Delivery Roadmap (4 Sprints)</h2>
          <div className="space-y-3 text-sm">
            {[
              { name: 'Sprint 1 — Foundation, Docker & Auth (Argon2id)', status: 'Completed', color: 'text-[#22C55E]' },
              { name: 'Sprint 2 — Corporate Clients, Hubs & CRM API', status: 'In Progress', color: 'text-[#3B82F6]' },
              { name: 'Sprint 3 — Decimal Billing Engine & Client Portal', status: 'Scheduled', color: 'text-[#A1A1AA]' },
              { name: 'Sprint 4 — Analytics, QA Automation & Release', status: 'Scheduled', color: 'text-[#A1A1AA]' },
            ].map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between rounded-lg border border-[#26282E] bg-[#08090B] px-4 py-3"
              >
                <span>{s.name}</span>
                <span className={`font-mono text-xs ${s.color}`}>{s.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#26282E] bg-[#101114] p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Project Requests ({leads.length})</h2>
          {leads.length === 0 ? (
            <p className="text-sm text-[#A1A1AA]">
              No new requests submitted in this browser yet. Submit one on{' '}
              <Link href="/request-project" className="text-[#3B82F6] underline">
                /request-project
              </Link>{' '}
              and it will appear here immediately.
            </p>
          ) : (
            <div className="space-y-3">
              {leads.map((lead, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-[#26282E] bg-[#08090B] p-4 text-sm flex flex-wrap justify-between gap-2"
                >
                  <div>
                    <div className="font-medium text-[#F5F5F7]">
                      {lead.service || 'Custom Software'} — {lead.company || lead.name}
                    </div>
                    <div className="text-xs text-[#A1A1AA] mt-1">{lead.description}</div>
                  </div>
                  <div className="text-xs font-mono text-[#3B82F6]">{lead.budget || 'TBD'}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
