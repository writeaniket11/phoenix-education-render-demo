import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";

export function TrustDisclaimer() {
  return (
    <div className="card" style={{ borderLeft: "4px solid var(--gold)" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <span className="icon-tile gold">
          <ShieldCheck size={22} />
        </span>
        <div>
          <h3>Trust & legal disclaimer</h3>
          <p style={{ marginBottom: 0 }}>{siteConfig.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
