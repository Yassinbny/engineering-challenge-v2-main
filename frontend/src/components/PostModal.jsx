import { useEffect, useState } from "react";
import { Button } from "./Button.jsx";
const initialForm = {
  name: "",
  category: "",
  price: "",
};

export function PostModal({ isOpen, onClose, setRefetchItems }) {
  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFieldErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
    setSubmitError("");
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      setIsSubmitting(true);
      setFieldErrors({});
      setSubmitError("");

      const response = await fetch("/api/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setFieldErrors(data.errors ?? {});
        setSubmitError(data.message ?? "Unable to create item");
        return;
      }

      setForm(initialForm);
      setRefetchItems((prev) => !prev);
      onClose();
    } catch (error) {
      setSubmitError("Unable to create item. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onMouseDown={closeOnBackdrop}
      className="fixed inset-0 z-20 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <section className="w-full max-w-105 rounded-lg bg-white shadow-2xl shadow-slate-900/25">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
            <h2 className="text-lg font-semibold leading-snug text-slate-950">
              Create item
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="flex size-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              X
            </button>
          </div>

          <div className="grid gap-3.5 p-5">
            {submitError ? (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                {submitError}
              </p>
            ) : null}

            <label className="grid gap-1.5">
              <span className="text-sm font-medium text-slate-700">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                autoFocus
                className={`rounded-md border px-3 py-2 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 ${
                  fieldErrors.name
                    ? "border-red-500 focus:ring-red-100"
                    : "border-slate-300"
                }`}
              />
              {fieldErrors.name?.[0] ? (
                <span className="text-sm text-red-700">
                  {fieldErrors.name[0]}
                </span>
              ) : null}
            </label>

            <label className="grid gap-1.5">
              <span className="text-sm font-medium text-slate-700">
                Category
              </span>
              <input
                name="category"
                value={form.category}
                onChange={updateField}
                className={`rounded-md border px-3 py-2 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 ${
                  fieldErrors.category
                    ? "border-red-500 focus:ring-red-100"
                    : "border-slate-300"
                }`}
              />
              {fieldErrors.category?.[0] ? (
                <span className="text-sm text-red-700">
                  {fieldErrors.category[0]}
                </span>
              ) : null}
            </label>

            <label className="grid gap-1.5">
              <span className="text-sm font-medium text-slate-700">Price</span>
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={updateField}
                className={`rounded-md border px-3 py-2 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 ${
                  fieldErrors.price
                    ? "border-red-500 focus:ring-red-100"
                    : "border-slate-300"
                }`}
              />
              {fieldErrors.price?.[0] ? (
                <span className="text-sm text-red-700">
                  {fieldErrors.price[0]}
                </span>
              ) : null}
            </label>
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-200 px-5 py-4">
            <Button type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create"}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
