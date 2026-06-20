"use client";

import { Save } from "lucide-react";
import { useState } from "react";
import type { Lead } from "@/lib/db";
import { leadStatuses, paymentStatuses } from "@/lib/domain";

export function AdminLeadTable({ leads }: { leads: Lead[] }) {
  const [rows, setRows] = useState(leads);
  const [savingId, setSavingId] = useState<number | null>(null);

  function change(id: number, key: keyof Lead, value: string) {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [key]: value } : row)));
  }

  async function save(row: Lead) {
    setSavingId(row.id);
    await fetch(`/api/admin/leads/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: row.status,
        paymentStatus: row.paymentStatus,
        counselorNotes: row.counselorNotes,
      }),
    });
    setSavingId(null);
  }

  if (rows.length === 0) {
    return <p>No leads yet. New inquiries and admission checker submissions will appear here.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Lead</th>
            <th>Profile</th>
            <th>Source</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Counsellor Notes</th>
            <th>Save</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((lead) => (
            <tr key={lead.id}>
              <td>
                <strong>{lead.studentName}</strong>
                <br />
                {lead.parentName ? <>Parent: {lead.parentName}<br /></> : null}
                {lead.mobile}
                <br />
                {lead.email}
              </td>
              <td>
                NEET: {lead.neetScore ?? "NA"}
                <br />
                Rank: {lead.neetRank ?? "NA"}
                <br />
                {lead.preferredCountry} / {lead.budgetRange || "Budget pending"}
              </td>
              <td>
                {lead.source}
                <br />
                {new Date(lead.createdAt).toLocaleString()}
              </td>
              <td>
                <select className="status-select" value={lead.status} onChange={(event) => change(lead.id, "status", event.target.value)}>
                  {leadStatuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </td>
              <td>
                <select
                  className="status-select"
                  value={lead.paymentStatus}
                  onChange={(event) => change(lead.id, "paymentStatus", event.target.value)}
                >
                  {paymentStatuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </td>
              <td>
                <textarea
                  className="table-note"
                  value={lead.counselorNotes}
                  onChange={(event) => change(lead.id, "counselorNotes", event.target.value)}
                  placeholder="Follow-up status, documents, next call, parent concern..."
                />
              </td>
              <td>
                <button className="btn btn-blue" type="button" onClick={() => save(lead)} disabled={savingId === lead.id}>
                  <Save size={16} /> {savingId === lead.id ? "Saving" : "Save"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
