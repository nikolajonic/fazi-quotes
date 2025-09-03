import { useSearchParams } from "react-router-dom";
import QuoteCard from "../../components/quote/quote";
import LoadingScreen from "../loading/loading-screen";
import useGetQuotes, { type SortDir } from "./hooks/useQuotes";
import Tags from "../../components/tags/tags";
import { ToastProvider } from "../../components/toast";

type QuoteType = {
  id: string;
  content: string;
  author: string;
  upvotesCount: number;
  downvotesCount: number;
  givenVote?: "upvote" | "downvote" | null;
};

const QuotesView = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageSize = parseInt(searchParams.get("pageSize") || "5", 10);
  const sortDirection = (searchParams.get("sortDirection") || "asc") as SortDir;

  const { data, isLoading } = useGetQuotes();

  const page = parseInt(searchParams.get("page") || "1", 10);

  const handlePrevPage = () => {
    if (page > 1) {
      handleSearchParamsChange("page", String(page - 1));
    }
  };

  const handleNextPage = () => {
    const maxPages = Math.ceil(data?.quotesCount / pageSize);
    if (page < maxPages) {
      handleSearchParamsChange("page", String(page + 1));
    }
  };

  const handleSearchParamsChange = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set(key, value);

    if (key !== "page") {
      newParams.set("page", "1");
    }

    setSearchParams(newParams, { replace: true });
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <div style={styles.orderWrapper}>
          <Tags />
          <select
            value={sortDirection}
            onChange={(e) =>
              handleSearchParamsChange("sortDirection", e.target.value)
            }
            style={styles.select}
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </div>
      </div>

      <div style={styles.list}>
        <ToastProvider>
          {data?.quotes?.length ? (
            data.quotes.map((quote: QuoteType) => (
              <QuoteCard
                id={quote.id}
                key={quote.id}
                content={quote.content}
                author={quote.author}
                upvotes={quote.upvotesCount}
                downvotes={quote.downvotesCount}
                givenVote={quote.givenVote}
              />
            ))
          ) : (
            <p>No quotes found.</p>
          )}
        </ToastProvider>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: 16,
        }}
      >
        <label style={styles.label}>
          Items per page:
          <select
            value={pageSize}
            onChange={(e) =>
              handleSearchParamsChange("pageSize", e.target.value)
            }
            style={{ ...styles.selectItemsPerPage, marginLeft: 8 }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </label>
        <label style={styles.label}>
          Page: &nbsp;
          <button onClick={handlePrevPage} disabled={page === 1}>
            <i className="fa-solid fa-angle-left" />
          </button>
          &nbsp; {page} / {Math.ceil(data?.quotesCount / pageSize) || 1} &nbsp;
          <button
            onClick={handleNextPage}
            disabled={page >= Math.ceil(data?.quotesCount / pageSize)}
          >
            <i className="fa-solid fa-angle-right" />
          </button>
        </label>
      </div>
    </div>
  );
};

export default QuotesView;

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    marginTop: "20px",
    marginBottom: "20px",
    width: "100%",
  },
  header: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: "12px",
    paddingRight: "16px",
  },
  orderWrapper: {
    gap: 12,
    flexDirection: "row",
    display: "flex",
    alignItems: "center",
  },
  label: {
    color: "#fff",
    display: "flex",
    alignItems: "center",
    paddingTop: 10,
  },
  select: {
    padding: "8px 12px",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    border: "none",
    backgroundColor: "transparent",
    outline: "none",
  },
  selectItemsPerPage: {
    padding: "8px 5px",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    border: "none",
    backgroundColor: "transparent",
    outline: "none",
  },
  list: {
    flex: 1,
    overflowY: "auto",
    padding: "0 16px 16px",
    width: "100%",
  },
};
