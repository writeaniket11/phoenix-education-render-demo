import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { createDocumentUpload, createLead } from "@/lib/db";

export const runtime = "nodejs";

const documentLabels: Record<string, string> = {
  neetScorecard: "NEET Scorecard",
  tenthMarksheet: "10th Marksheet",
  twelfthMarksheet: "12th Marksheet",
  aadhaarCard: "Aadhaar Card",
  domicileCertificate: "Domicile Certificate",
  casteCertificate: "Caste Certificate",
  passport: "Passport",
  passportPhoto: "Passport Size Photo",
  otherDocuments: "Other Documents",
};

function cleanFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-|-$/g, "");
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const studentName = String(formData.get("studentName") ?? "").trim();
    const mobile = String(formData.get("mobile") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    if (studentName.length < 2 || mobile.length < 8) {
      return NextResponse.json({ message: "Student name and mobile number are required." }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), ".data", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const savedFiles: { field: string; label: string; fileName: string; storedName: string; size: number }[] = [];
    for (const [field, label] of Object.entries(documentLabels)) {
      const file = formData.get(field);
      if (file instanceof File && file.size > 0) {
        const safeName = cleanFileName(file.name || `${field}.bin`);
        const storedName = `${Date.now()}-${field}-${safeName}`;
        await fs.writeFile(path.join(uploadDir, storedName), Buffer.from(await file.arrayBuffer()));
        savedFiles.push({ field, label, fileName: safeName, storedName, size: file.size });
      }
    }

    if (savedFiles.length === 0) {
      return NextResponse.json({ message: "Please upload at least one document." }, { status: 400 });
    }

    const id = createDocumentUpload({
      studentName,
      mobile,
      email,
      filesJson: JSON.stringify(savedFiles),
    });

    createLead({
      studentName,
      mobile,
      email,
      preferredCourse: "MBBS",
      preferredCountry: "Both",
      source: "Document Upload",
      message: `Uploaded documents: ${savedFiles.map((file) => file.label).join(", ")}`,
    });

    return NextResponse.json({
      id,
      message: "Documents uploaded successfully. Our counsellor will verify them and update your status.",
    });
  } catch {
    return NextResponse.json({ message: "Document upload failed. Please try again with clear files." }, { status: 500 });
  }
}
