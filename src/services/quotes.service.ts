import { axiosCore } from "../utils/axios";

type QuotesType = {
  page: number;
  pageSize: number;
  sortBy: "createdAt" | "author" | "upvotesCount";
  sortDirection: "asc" | "desc";
  tags?: string;
};

type Vote = {
  id: string;
  vote: "upvote" | "downvote";
};

class QuotesApiService {
  static getQuotes(params: QuotesType) {
    return axiosCore.get("/quotes", { params });
  }

  static getTags() {
    return axiosCore.get("/tags");
  }

  static postVote(params: Vote) {
    const url = `/quotes/${params.id}/${params.vote}`;
    return axiosCore.post(url);
  }
  static deleteVote(params: Vote) {
    const url = `/quotes/${params.id}/${params.vote}`;
    return axiosCore.delete(url);
  }

  static createQuote(data: {
    content: string;
    author: string;
    tags?: string[];
  }) {
    return axiosCore.post("/quotes", data);
  }
}
export default QuotesApiService;
