import React from "react";
import "./style.css";
import QuotesApiService from "../../services/quotes.service";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "../../components/toast";
import type { QuoteProps, QuotesResponse } from "../../types/quote";

function getScoreColor(percentage: number) {
  const hue = Math.round((Math.max(0, Math.min(100, percentage)) / 100) * 120);
  return `hsl(${hue} 70% 45%)`;
}

const QuoteCard: React.FC<QuoteProps> = ({
  id,
  content,
  author,
  upvotes,
  downvotes,
  givenVote,
}) => {
  const total = upvotes + downvotes;
  const percentage = total > 0 ? Math.round((upvotes / total) * 100) : 0;
  const scoreColor = getScoreColor(percentage);
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const handleVote = async (quoteId: string, vote: "upvote" | "downvote") => {
    try {
      const isDelete = givenVote === vote;

      const { data: updated } = isDelete
        ? await QuotesApiService.deleteVote({ id: quoteId, vote })
        : await QuotesApiService.postVote({ id: quoteId, vote });

      queryClient.setQueriesData<QuotesResponse>(
        { queryKey: ["QUOTES"] },
        (oldQuotes) => {
          if (!oldQuotes) return oldQuotes;
          if (!oldQuotes.quotes.some((quote) => quote.id === updated.id))
            return oldQuotes;
          return {
            ...oldQuotes,
            quotes: oldQuotes.quotes.map((quote) =>
              quote.id === updated.id ? updated : quote
            ),
          };
        }
      );

      showToast(
        isDelete ? "Vote successfully deleted" : "Vote successfully recorded",
        "success"
      );
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      showToast(
        error?.response?.data?.error ?? "Something went wrong",
        "error"
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={{ ...styles.voteSection, color: scoreColor }}>
        <button className="arrow-btn" onClick={() => handleVote(id, "upvote")}>
          <i
            style={{ color: givenVote === "upvote" ? "white" : "gray" }}
            className="fa-solid fa-caret-up"
          />
        </button>

        <div style={styles.percentage}>{percentage}%</div>

        <div style={styles.voteCount}>
          {upvotes}/{downvotes}
        </div>

        <button
          className="arrow-btn"
          onClick={() => handleVote(id, "downvote")}
        >
          <i
            style={{ color: givenVote === "downvote" ? "white" : "gray" }}
            className="fa-solid fa-caret-down"
          />
        </button>
      </div>

      <div style={styles.quoteBox}>
        <p style={styles.content}>{content}</p>
        <p style={styles.author}>— {author}</p>
      </div>
    </div>
  );
};

export default QuoteCard;

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    alignItems: "stretch",
    gap: 12,
    margin: "16px 0",
  },
  voteSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: 56,
    fontWeight: 600,
  },
  percentage: {
    fontSize: 14,
    fontWeight: 800,
    margin: "6px 0 2px",
  },
  voteCount: {
    fontSize: 12,
    color: "#8892a6",
    marginBottom: 6,
  },
  quoteBox: {
    background: "#fff",
    borderRadius: 8,
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    padding: "16px 20px",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  content: {
    margin: 0,
    fontSize: 16,
    lineHeight: 1.5,
    color: "#111",
  },
  author: {
    margin: "12px 0 0",
    fontSize: 12,
    color: "#555",
    textAlign: "right",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
};
