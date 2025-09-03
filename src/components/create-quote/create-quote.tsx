import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import FormInput from "../form-input";
import { FormProvider, useForm } from "react-hook-form";
import { useToast } from "../toast";
import QuotesApiService from "../../services/quotes.service";
import { useQueryClient } from "@tanstack/react-query";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type CreateQuoteForm = { content: string; author: string; tags: string };

const CreateQuote: React.FC<Props> = ({ isOpen, onClose }) => {
  const methods = useForm<CreateQuoteForm>({
    defaultValues: { content: "", author: "", tags: "" },
  });
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const closeAndReset = () => {
    reset();
    onClose();
  };

  const onSubmit = async (data: CreateQuoteForm) => {
    try {
      const tags = data.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const payload = { content: data.content, author: data.author, tags };
      await QuotesApiService.createQuote(payload);
      queryClient.invalidateQueries({ queryKey: ["QUOTES"] });
      queryClient.invalidateQueries({ queryKey: ["QUOTES_TAGS"] });
      showToast("New quote successfully created", "success");
      closeAndReset();
    } catch {
      showToast("Could not create the quote", "error");
    }
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div style={styles.overlay} onClick={closeAndReset}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <h2>Create Quote</h2>
            <FormInput
              label="Content"
              type="text"
              name="content"
              rules={{ required: "Content of quote is required" }}
            />
            <FormInput
              label="Author"
              type="text"
              name="author"
              rules={{ required: "Name of author is required" }}
            />
            <FormInput
              label="Tags (comma separated)"
              type="text"
              name="tags"
              rules={{ required: "Tag is required" }}
            />
            <div style={{ display: "flex", justifyContent: "space-evenly" }}>
              <button
                style={styles.createBtn}
                type="submit"
                disabled={isSubmitting}
              >
                Create
              </button>
              <button
                style={styles.closeBtn}
                type="button"
                onClick={closeAndReset}
              >
                Close
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>,
    document.body
  );
};

export default CreateQuote;

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "#395087",
    padding: "24px",
    borderRadius: "12px",
    minWidth: "320px",
    maxWidth: "560px",
    width: "100%",
    color: "#fff",
  },
  createBtn: {
    marginTop: "16px",
    padding: "8px 12px",
    width: "150px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#78b865",
    color: "#fff",
    cursor: "pointer",
  },
  closeBtn: {
    marginTop: "16px",
    padding: "8px 12px",
    width: "150px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#444",
    color: "#fff",
    cursor: "pointer",
  },
};
