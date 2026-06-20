import { CalendarCheck, FileText, ListChecks, UserRound } from "lucide-react";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/LogoutButton";
import { getCurrentStudent } from "@/lib/auth";
import { getStudentDashboard } from "@/lib/db";

export const dynamic = "force-dynamic";

function parseFiles(filesJson: string) {
  try {
    return JSON.parse(filesJson) as { label: string; fileName: string }[];
  } catch {
    return [];
  }
}

export default async function StudentPage() {
  const student = await getCurrentStudent();
  if (!student) redirect("/student/login");

  const dashboard = getStudentDashboard(student);
  const latestLead = dashboard.leads[0];
  const latestBooking = dashboard.bookings[0];

  return (
    <section className="dashboard-shell">
      <div className="container">
        <div className="dashboard-top">
          <div>
            <span className="eyebrow">Student dashboard</span>
            <h1 style={{ fontSize: "2.7rem", marginBottom: 6 }}>Hello, {student.name}</h1>
            <p style={{ marginBottom: 0 }}>Track admission status, documents, counsellor remarks, and suggested next steps.</p>
          </div>
          <LogoutButton role="student" />
        </div>

        <div className="student-grid">
          <aside className="stack">
            <div className="card">
              <span className="icon-tile">
                <UserRound size={22} />
              </span>
              <h2 style={{ fontSize: "1.45rem" }}>Profile details</h2>
              <p>
                {student.email}
                <br />
                {student.mobile}
                <br />
                {student.city}, {student.state}
              </p>
            </div>
            <div className="card">
              <span className="icon-tile green">
                <ListChecks size={22} />
              </span>
              <h2 style={{ fontSize: "1.45rem" }}>Suggested next steps</h2>
              <p>{student.nextSteps}</p>
              <a className="btn btn-blue" href="/document-upload">
                Upload Documents
              </a>
            </div>
          </aside>

          <div className="stack">
            <div className="grid-3">
              <div className="metric">
                <strong>{dashboard.leads.length}</strong>
                <span>Lead records</span>
              </div>
              <div className="metric">
                <strong>{dashboard.documents.length}</strong>
                <span>Document uploads</span>
              </div>
              <div className="metric">
                <strong>{dashboard.bookings.length}</strong>
                <span>Appointments</span>
              </div>
            </div>

            <div className="card">
              <h2 style={{ fontSize: "1.55rem" }}>Admission status</h2>
              <p>{latestLead?.status || student.admissionStatus}</p>
              <h3>Counsellor remarks</h3>
              <p>{latestLead?.counselorNotes || student.remarks}</p>
            </div>

            <div className="grid-2">
              <div className="card">
                <span className="icon-tile gold">
                  <CalendarCheck size={22} />
                </span>
                <h2 style={{ fontSize: "1.45rem" }}>Counselling appointment</h2>
                <p>
                  {latestBooking
                    ? `${latestBooking.sessionType}: ${latestBooking.appointmentDate} at ${latestBooking.appointmentTime}`
                    : student.appointment || "No appointment booked yet."}
                </p>
                <a className="btn btn-primary" href="/book-counselling">
                  Book Counselling
                </a>
              </div>
              <div className="card">
                <span className="icon-tile">
                  <FileText size={22} />
                </span>
                <h2 style={{ fontSize: "1.45rem" }}>Uploaded documents</h2>
                {dashboard.documents.length === 0 ? (
                  <p>No uploaded documents yet.</p>
                ) : (
                  dashboard.documents.map((upload) => (
                    <div key={upload.id} style={{ marginBottom: 14 }}>
                      <strong>{new Date(upload.createdAt).toLocaleDateString()}</strong>
                      <div className="college-meta" style={{ marginTop: 8 }}>
                        {parseFiles(upload.filesJson).map((file) => (
                          <span className="mini-pill" key={file.fileName}>
                            {file.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
