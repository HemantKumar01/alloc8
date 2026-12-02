import { jsPDF } from "jspdf";

export const VERIFICATION_TEXT = "digitally verified on dec 2, 2026";

// Draw text and shapes directly: DOM screenshots can introduce browser-specific
// background artifacts and make the entire PDF blurry or clipped on mobile.
export function createAllocationPdf(student, { logo, generatedAt = new Date() } = {}) {
  const pdf = new jsPDF("p", "mm", "a4");
  pdf.setProperties({ title: "Room allocation details", author: "Students' Gymkhana, IIT Patna" });
  pdf.setTextColor("#172033");
  if (logo) {
    const props = pdf.getImageProperties(logo);
    const height = 24 * props.height / props.width;
    pdf.addImage(logo, "JPEG", 20, 18, 24, height);
    pdf.addImage(logo, "JPEG", 166, 18, 24, height);
  }
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(15);
  pdf.text("Students' Gymkhana", 105, 27, { align: "center" });
  pdf.setFontSize(12);
  pdf.text("IIT Patna", 105, 35, { align: "center" });
  pdf.setDrawColor("#CBD5E1");
  pdf.line(20, 49, 190, 49);

  pdf.setFillColor("#EFB23C");
  pdf.roundedRect(20, 56, 170, 14, 2, 2, "F");
  pdf.setFillColor("#15803D");
  pdf.circle(37, 63, 3, "F");
  pdf.setDrawColor("#FFFFFF");
  pdf.setLineWidth(0.65);
  pdf.line(35.5, 63, 36.6, 64.2);
  pdf.line(36.6, 64.2, 38.6, 61.8);
  pdf.setTextColor("#422A0B");
  pdf.setFontSize(11);
  pdf.text(VERIFICATION_TEXT, 44, 64.3);

  pdf.setTextColor("#172033");
  pdf.setFontSize(12);
  pdf.text("Room allocation confirmation", 20, 85);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10.5);
  pdf.text("Your room has been booked successfully. Your allocation details are below.", 20, 94);

  let y = 108;
  const field = (label, value) => {
    pdf.setFont("helvetica", "normal");
    const lines = pdf.splitTextToSize(String(value), 117);
    const height = Math.max(12, lines.length * 5 + 6);
    if (y + height > 270) { pdf.addPage(); y = 24; }
    pdf.setFont("helvetica", "bold");
    pdf.text(label, 20, y);
    pdf.setFont("helvetica", "normal");
    pdf.text(lines, 73, y);
    pdf.setDrawColor("#E2E8F0");
    pdf.setLineWidth(0.2);
    pdf.line(20, y + height - 6, 190, y + height - 6);
    y += height;
  };
  field("Name", student.name);
  field("Roll No.", student.rollnum.toUpperCase());
  field("Hostel", student.room.split("-")[0] || student.hostel);
  field("Room No.", student.roomNum);
  field("Occupancy", student.occupancy);
  field("Roommates", student.roommates.length
    ? student.roommates.map(({ rollnum, name }) => `${rollnum} - ${name}`).join("\n")
    : "None (single occupancy)");
  field("PDF generated at", `${new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "medium",
  }).format(generatedAt)} IST`);
  if (y + 24 > 277) { pdf.addPage(); y = 24; }
  pdf.text("Regards,", 20, y + 10);
  pdf.setFont("helvetica", "bold");
  pdf.text("IIT Patna", 20, y + 17);
  return pdf;
}
