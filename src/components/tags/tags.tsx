import { useMemo, useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import useGetQuoteTags from "./hooks/useTags";

const TagSelector = () => {
  const { data, isLoading } = useGetQuoteTags();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const allTags: string[] = useMemo(() => data?.data ?? [], [data]);

  const selectedTags = useMemo(
    () => new Set((searchParams.get("tags") || "").split(",").filter(Boolean)),
    [searchParams]
  );

  const toggleTag = (tag: string) => {
    const params = new URLSearchParams(searchParams);
    const next = new Set(selectedTags);

    if (next.has(tag)) next.delete(tag);
    else next.add(tag);

    const tagList = Array.from(next);

    if (tagList.length) params.set("tags", tagList.join(","));
    else params.delete("tags");

    setSearchParams(params, { replace: true });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading) return <div>Loading tags...</div>;

  const buttonLabel = selectedTags.size
    ? Array.from(selectedTags).slice(0, 1).join(", ") +
      (selectedTags.size > 1 ? ` (+${selectedTags.size - 1} more)` : "")
    : "Choose tags";

  return (
    <div ref={dropdownRef} style={styles.container}>
      <button onClick={() => setIsOpen((o) => !o)} style={styles.button}>
        {buttonLabel}
        <span>
          {isOpen ? (
            <i
              style={{ marginLeft: 10, fontSize: 12 }}
              className="fa-solid fa-angle-up"
            ></i>
          ) : (
            <i
              style={{ marginLeft: 10, fontSize: 12 }}
              className="fa-solid fa-angle-down"
            ></i>
          )}
        </span>
      </button>

      {isOpen && (
        <div style={styles.dropdown}>
          {allTags.map((tag) => (
            <label key={tag} style={styles.option}>
              <input
                type="checkbox"
                checked={selectedTags.has(tag)}
                onChange={() => toggleTag(tag)}
              />
              {tag}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagSelector;

const styles: Record<string, React.CSSProperties> = {
  container: { position: "relative", width: 200 },
  button: {
    width: "100%",
    padding: "8px 12px",
    borderRadius: 6,
    color: "#fff",
    fontSize: "16px",
    backgroundColor: "transparent",
    cursor: "pointer",
    border: "0px solid transparent",
    justifyContent: "space-between",
  },
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    width: "100%",
    background: "#fff",
    border: "0px solid transparent",
    borderRadius: 6,
    marginTop: 4,
    maxHeight: 200,
    overflowY: "auto",
    zIndex: 1000,
  },
  option: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 10px",
    cursor: "pointer",
    userSelect: "none",
  },
};
