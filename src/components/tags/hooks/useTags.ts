import { useQuery, keepPreviousData } from "@tanstack/react-query";
import QuotesApiService from "../../../services/quotes.service";

function useGetQuoteTags() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["QUOTES_TAGS"],
    queryFn: () => QuotesApiService.getTags(),
    placeholderData: keepPreviousData,
  });

  return { data, isLoading, isError, refetch };
}

export default useGetQuoteTags;
