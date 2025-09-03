import { useQuery, keepPreviousData } from "@tanstack/react-query";
import QuotesApiService from "../../../services/quotes.service";

function useGetQuoteVote(id: string, vote: "upvote" | "downvote") {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["QUOTE", id],
    queryFn: () => QuotesApiService.postVote({ id, vote }),
    placeholderData: keepPreviousData,
  });

  return { data, isLoading, isError, refetch };
}

export default useGetQuoteVote;
