import ProjectModel from "../model/projectModel";
import VotesModel from "../model/votesModel";

class VoteService {
  static async createVotes(projectId: number, memberIds: string[]) {
    const options = await ProjectModel.getAllOptions(projectId);
    const optionIds = options.map((o) => o.id);

    for (let memberId of memberIds) {
      for (let optionId of optionIds) {
        await VotesModel.createVote(optionId, Number(memberId));
      }
    }
  }
}

export default VoteService;
