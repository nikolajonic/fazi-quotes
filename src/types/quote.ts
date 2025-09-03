export type QuoteProps = {
  id: string;
  content: string;
  author: string;
  upvotes: number;
  downvotes: number;
  givenVote?: "upvote" | "downvote" | null | undefined;
};
export type Quote = {
  id: string;
  content: string;
  author: string;
  upvotesCount: number;
  downvotesCount: number;
  createdAt: string;
  tags?: string[];
  givenVote?: "upvote" | "downvote" | null | undefined;
};

export type QuotesResponse = {
  quotes: Quote[];
  page: number;
  pageSize: number;
  total: number;
};
