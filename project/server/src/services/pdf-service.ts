import PDFDocument from "pdfkit";
import path from "path";
import DateUtils from "../utils/date";
import { ParticipantsReport, ProjectOption } from "../model/projectModel";

interface ParticipantsReportFull extends ParticipantsReport {
  weight: number;
}

class PDFService {
  static addSeparationLine(doc: typeof PDFDocument) {
    doc
      .moveTo(50, doc.y)
      .lineTo(545, doc.y)
      .strokeColor("#565f64")
      .lineWidth(2)
      .stroke();

    doc.moveDown(1);
  }

  static writeHeader(doc: typeof PDFDocument) {
    const logoPath = path.join(__dirname, "../assets", "logo-main.jpg");
    const logoWidth = 80;
    const logoHeight = 80;

    doc.image(logoPath, 50, 50, {
      width: logoWidth,
      height: logoHeight,
    });

    doc
      .fontSize(20)
      .font("Helvetica-Bold")
      .fillColor("#2d3142")
      .text("Take-A-Vote Project Report", 50 + logoWidth + 30, 50 + 30, {
        align: "left",
      });

    const headerBottomY = Math.max(doc.y, 50 + 80);

    doc
      .moveTo(50, headerBottomY + 10)
      .lineTo(545, headerBottomY + 10)
      .strokeColor("#565f64")
      .lineWidth(2)
      .stroke();

    doc.moveDown(3);
  }

  static writeOverview(
    doc: typeof PDFDocument,
    name: string,
    description: string,
    createdAt: Date,
    startDate: Date,
    endDate: Date
  ) {
    doc
      .fontSize(14)
      .font("Helvetica-Bold")
      .fillColor("black")
      .text(`Project Name: `, 50, doc.y, { continued: true })
      .font("Helvetica")
      .text(name, { indent: 10 });

    doc.fontSize(10).moveDown(1);

    doc.font("Helvetica-Bold").fontSize(14).text(`Description:`);

    doc.fontSize(5).moveDown(1);

    doc.font("Helvetica").fontSize(12).fillColor("black").text(description, {
      indent: 20,
      align: "left",
      lineGap: 4,
    });

    doc.fontSize(10).moveDown(1);

    // Created At
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("Project Created: ", { continued: true })
      .font("Helvetica")
      .text(DateUtils.getFullDate(createdAt));

    doc.moveDown(1);

    // Started and Created

    const leftText = `Started on: ${DateUtils.getFullDate(startDate)}`;
    const rightText = `Ended on: ${DateUtils.getFullDate(endDate)}`;

    // Save current Y position so both texts are on the same line
    const y = doc.y;

    // Left side
    doc
      .font("Helvetica-Bold")
      .text("Started on: ", 50, y, { continued: true })
      .font("Helvetica")
      .text(DateUtils.getFullDate(startDate), doc.x, y);

    // Right side
    const rightTextWidth = doc.widthOfString(rightText);
    const pageWidth = doc.page.width;
    const margin = doc.page.margins.left; // assuming left = right
    const xRight = pageWidth - margin * 2 - rightTextWidth;

    doc
      .font("Helvetica-Bold")
      .text("Ended on: ", xRight, y, { continued: true })
      .font("Helvetica")
      .text(DateUtils.getFullDate(endDate), doc.x, y);

    // Move down after the line
    doc.moveDown(1);
  }

  static addOwnerLine(doc: typeof PDFDocument, name: string) {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("Project Created: ", 50, doc.y, { continued: true })
      .font("Helvetica")
      .text(name);

    doc.moveDown(1);
  }

  static addParticipants(
    doc: typeof PDFDocument,
    participants: ParticipantsReportFull[]
  ) {
    const startX = 50;
    let currentY = doc.y + 10;

    // Section title
    doc
      .font("Helvetica-Bold")
      .fontSize(16)
      .fillColor("black")
      .text("Project Participants", startX, currentY, { align: "center" });

    currentY = doc.y + 15;

    // Table column headers
    const headers = ["Name", "Role", "Weights Subm.", "Votes Subm.", "Score"];
    const columnWidths = [140, 90, 110, 110, 80];

    doc.fontSize(12).font("Helvetica-Bold");

    let x = startX;
    headers.forEach((header, i) => {
      doc.text(header, x, currentY);
      x += columnWidths[i];
    });

    currentY += 20;
    doc.font("Helvetica").fontSize(11);

    // Draw rows
    participants.forEach((p) => {
      let x = startX;
      const values = [
        p.name,
        p.role,
        p.weights_submitted,
        p.votes_submitted,
        p.weight,
      ];

      values.forEach((text, i) => {
        doc.text(String(text), x, currentY);
        x += columnWidths[i];
      });

      currentY += 20;

      // Add new page if overflow
      if (currentY > doc.page.height - 50) {
        doc.addPage();
        currentY = 50;
      }
    });

    doc.moveDown(2);
  }

  static writeTotalParticipants(doc: typeof PDFDocument, total: number) {
    doc
      .moveDown(1)
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("black")
      .text(`Total Participants: `, 50, doc.y, { continued: true })
      .font("Helvetica")
      .text(`${total}`);

    doc.fontSize(10).moveDown(1);
  }

  static writeOptions(doc: typeof PDFDocument, options: ProjectOption[]) {
    const pageWidth = doc.page.width;
    const margin = doc.page.margins.left;
    const contentWidth = pageWidth - margin * 2;

    // Section title: centered
    doc
      .moveDown(1)
      .font("Helvetica-Bold")
      .fontSize(16)
      .fillColor("black")
      .text("Project Options", margin, doc.y, {
        align: "center",
        width: contentWidth,
      });

    doc.moveDown(1);

    // List options
    options.forEach((opt, i) => {
      doc
        .font("Helvetica-Bold")
        .fontSize(12)
        .fillColor("black")
        .text(`${i + 1}. ${opt.title}`);

      doc.moveDown(0.25);

      doc
        .font("Helvetica")
        .fontSize(11)
        .fillColor("#131515")
        .text(opt.description, {
          indent: 20,
          lineGap: 4,
        });

      doc.moveDown(0.5); // spacing between options
    });
  }

  static writeResults(doc: typeof PDFDocument, results: ProjectOption[]) {
    const pageWidth = doc.page.width;
    const margin = doc.page.margins.left;
    const contentWidth = pageWidth - margin * 2;

    // Section title: centered
    doc
      .moveDown(1)
      .font("Helvetica-Bold")
      .fontSize(16)
      .fillColor("black")
      .text("Results of Voting", margin, doc.y, {
        align: "center",
        width: contentWidth,
      });

    doc.moveDown(1);

    // Results list
    results.forEach((r, i) => {
      const percentageFormatted = `${r.score}%`;

      doc
        .font("Helvetica-Bold")
        .fontSize(12)
        .fillColor("black")
        .text(`${i + 1}. ${r.title}`, {
          continued: true,
        })
        .font("Helvetica")
        .text(` — ${percentageFormatted}`, {
          continued: false,
        });

      doc.moveDown(0.5);
    });

    doc.moveDown(0.5);
  }
}

export default PDFService;
