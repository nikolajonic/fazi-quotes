import { useSearchParams } from "react-router-dom";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import QuotesApiService from "../../../services/quotes.service";

export type SortBy = "createdAt" | "author" | "upvotesCount";
export type SortDir = "asc" | "desc";

function useGetQuotes() {
  const [searchParams] = useSearchParams();

  const page = parseInt(searchParams.get("page") || "1", 10);
  const pageSize = parseInt(searchParams.get("pageSize") || "5", 10);
  const sortBy = (searchParams.get("sortBy") || "createdAt") as SortBy;
  const sortDirection = (searchParams.get("sortDirection") || "asc") as SortDir;
  const tags = searchParams.get("tags") || "";

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["QUOTES", page, pageSize, sortBy, sortDirection, tags],
    queryFn: async () => {
      const res = await QuotesApiService.getQuotes({
        page,
        pageSize,
        sortBy,
        sortDirection,
        tags,
      });
      return res.data;
    },
    placeholderData: keepPreviousData,
  });

  return { data, isLoading, isError, refetch };
}

export default useGetQuotes;
