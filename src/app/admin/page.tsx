import { CalendarDays, FileText, GraduationCap, UsersRound } from "lucide-react";
import { redirect } from "next/navigation";
import { AdminContentManager } from "@/components/AdminContentManager";
import { AdminLeadTable } from "@/components/AdminLeadTable";
import { LogoutButton } from "@/components/LogoutButton";
import { getCurrentAdmin } from "@/lib/auth";
import { getAdminDashboard } from "@/lib/db";

export const dynamic = "force-dynamic";

function parseFiles(filesJson: string) {
  try {
    return JSON.parse(filesJson) as { label: string; fileName: string; storedName: string }[];
  } catch {
    return [];
  }
}

export default async function AdminPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const dashboard = getAdminDashboard();
  const latestBookings = dashboard.bookings.slice(0, 8);
  const latestDocuments = dashboard.documents.slice(0, 8);

  return (
    <section className="dashboard-shell">
      <div className="container">
        <div className="dashboard-top">
          <div>
            <span className="eyebrow">Admin dashboard</span>
            <h1 style={{ fontSize: "2.7rem", marginBottom: 6 }}>Welcome, {admin.name}</h1>
            <p style={{ marginBottom: 0 }}>Lead generation, counselling operations, documents, content, and follow-up tracking.</p>
          </div>
          <LogoutButton role="admin" />
        </div>

        <div className="metric-grid">
          <div className="metric">
            <UsersRound size={22} />
            <strong>{dashboard.leads.length}</strong>
            <span>Student inquiries</span>
          </div>
          <div className="metric">
            <CalendarDays size={22} />
            <strong>{dashboard.bookings.length}</strong>
            <span>Counselling bookings</span>
          </div>
          <div className="metric">
            <FileText size={22} />
            <strong>{dashboard.documents.length}</strong>
            <span>Document uploads</span>
          </div>
          <div className="metric">
            <GraduationCap size={22} />
            <strong>{dashboard.colleges.length}</strong>
            <span>College records</span>
          </div>
        </div>

        <div className="tabs">
          {["Student inquiries", "Admission chance leads", "Document uploads", "Blog posts", "Services", "Testimonials", "College data", "Follow-up status", "Payment status", "Counsellor notes"].map(
            (label) => (
              <span className="tab-chip" key={label}>
                {label}
              </span>
            ),
          )}
        </div>

        <div className="stack">
          <div className="card">
            <h2 style={{ fontSize: "1.7rem" }}>Lead management</h2>
            <p>Update lead status, payment status, and counsellor notes directly from the table.</p>
            <AdminLeadTable leads={dashboard.leads} />
          </div>

          <div className="grid-2">
            <div className="card">
              <h2 style={{ fontSize: "1.55rem" }}>Counselling bookings</h2>
              <div className="table-wrap">
                <table className="data-table" style={{ minWidth: 680 }}>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Session</th>
                      <th>Appointment</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {latestBookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>
                          <strong>{booking.studentName}</strong>
                          <br />
                          {booking.mobile}
                        </td>
                        <td>{booking.sessionType}</td>
                        <td>
                          {booking.appointmentDate}
                          <br />
                          {booking.appointmentTime}
                        </td>
                        <td>{booking.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card">
              <h2 style={{ fontSize: "1.55rem" }}>Document uploads</h2>
              <div className="table-wrap">
                <table className="data-table" style={{ minWidth: 680 }}>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Files</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {latestDocuments.map((upload) => (
                      <tr key={upload.id}>
                        <td>
                          <strong>{upload.studentName}</strong>
                          <br />
                          {upload.mobile}
                        </td>
                        <td>
                          {parseFiles(upload.filesJson).map((file) => (
                            <span className="mini-pill" key={file.storedName} style={{ marginRight: 4 }}>
                              {file.label}
                            </span>
                          ))}
                        </td>
                        <td>{upload.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="grid-2">
            <AdminContentManager />
            <div className="card">
              <h2 style={{ fontSize: "1.55rem" }}>Content inventory</h2>
              <div className="grid-2">
                <div className="metric">
                  <strong>{dashboard.services.length}</strong>
                  <span>Services</span>
                </div>
                <div className="metric">
                  <strong>{dashboard.blogs.length}</strong>
                  <span>Blog posts</span>
                </div>
                <div className="metric">
                  <strong>{dashboard.testimonials.length}</strong>
                  <span>Testimonials</span>
                </div>
                <div className="metric">
                  <strong>{dashboard.colleges.length}</strong>
                  <span>College data</span>
                </div>
              </div>
              <p style={{ marginTop: 18, marginBottom: 0 }}>
                Added content appears in the public pages after refresh because the site reads services, blogs,
                testimonials, and college data from SQLite.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
