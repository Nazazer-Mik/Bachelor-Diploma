import PDFDocument from "pdfkit";
import ProjectModel from "../model/projectModel";
import PDFService from "./pdf-service";
import UserModel from "../model/userModel";
import ProjectService from "./project-service";

class ReportingService {
  static async processOverview(
    doc: typeof PDFDocument,
    projectId: number,
    reportType: "full" | "shallow"
  ) {
    const overview = await ProjectModel.getOne(projectId);
    PDFService.writeOverview(
      doc,
      overview.name,
      overview.description,
      overview.creation_date as Date,
      overview.start_date,
      overview.deadline_date
    );

    if (reportType === "full") {
      const owner = (await UserModel.getById(overview.owner_fk as string))[0];
      PDFService.addOwnerLine(doc, `${owner.first_name} ${owner.last_name}`);
    }

    PDFService.addSeparationLine(doc);
  }

  static async processParticipants(
    doc: typeof PDFDocument,
    projectId: number,
    reportType: "full" | "shallow",
    organizationId: number
  ) {
    const participantsRaw = await ProjectModel.getParticipantsReport(projectId);
    const userWeights = await ProjectService.getUserCoefs(projectId);
    const participants = participantsRaw
      .map((p) => ({
        ...p,
        weight: userWeights.filter((u) => u.id === p.id)[0].weight,
      }))
      .sort((a, b) => b.weight - a.weight);

    PDFService.addParticipants(doc, participants);

    if (reportType === "full") {
      const matchingProject = (
        await ProjectModel.getProjectsEnded("", organizationId)
      ).find((p) => p.id === projectId);

      const totalParticipants = matchingProject?.participants;
      PDFService.writeTotalParticipants(doc, totalParticipants);
    }

    PDFService.addSeparationLine(doc);
  }

  static async processOptions(doc: typeof PDFDocument, projectId: number) {
    const options = await ProjectModel.getAllOptions(projectId);
    PDFService.writeOptions(doc, options);
    PDFService.addSeparationLine(doc);
  }

  static async processResults(doc: typeof PDFDocument, projectId: number) {
    const userWeights = await ProjectService.getUserCoefs(projectId);
    const results = await ProjectService.calculateOptions(
      projectId,
      userWeights
    );
    const resultsPercents = (
      await ProjectService.convertOptionsToPercents(results)
    ).sort((a, b) => b.score - a.score);

    PDFService.writeResults(doc, resultsPercents);
    PDFService.addSeparationLine(doc);
  }
}

export default ReportingService;
