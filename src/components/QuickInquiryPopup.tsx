"use client";

import { MessageSquarePlus, X } from "lucide-react";
import { useState } from "react";
import { InquiryForm } from "@/components/InquiryForm";

export function QuickInquiryPopup() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="btn btn-blue quick-inquiry-toggle" type="button" onClick={() => setOpen(true)}>
        <MessageSquarePlus size={19} /> <span>Quick Inquiry</span>
      </button>
      {open ? (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="quick-inquiry-title">
          <div className="modal-card">
            <div className="modal-head">
              <div>
                <h2 id="quick-inquiry-title" style={{ fontSize: "1.35rem", marginBottom: 4 }}>
                  Quick inquiry
                </h2>
                <p style={{ marginBottom: 0 }}>A counsellor will review your profile and call you.</p>
              </div>
              <button className="icon-button" type="button" aria-label="Close quick inquiry" onClick={() => setOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <InquiryForm source="Quick Inquiry Popup" compact />
          </div>
        </div>
      ) : null}
    </>
  );
}
