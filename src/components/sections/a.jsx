import { useState } from "react";
import CosmicSubmitButton from "../CosmicSubmitButton";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState("");

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.message.trim()) newErrors.message = "Message is required";

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setResult("Sending....");

    const formData = new FormData(event.target);
    formData.append("access_key", "988c85fd-34f2-4afc-9190-9cd604d119d1");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully 🚀");
      event.target.reset();
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    } else {
      setResult("Error ❌");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="relative z-10 flex flex-col gap-5 border-violet-400 shadow-[0_0_25px_rgba(139,92,246,0.3)] contact-form"
    >
      {/* NAME */}
      <div className="flex flex-col gap-2">
        <label className="text-sm text-zinc-300 font-medium">
          Your Name
        </label>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="input-form h-12 rounded-xl border border-violet-400/40 bg-black/50 px-4 text-white outline-none transition-all duration-300 focus:border-violet-400 focus:shadow-[0_0_25px_rgba(139,92,246,0.5)]"
        />

        {errors.name && (
          <p className="text-red-400 text-xs animate-pulse">
            {errors.name}
          </p>
        )}
      </div>

      {/* EMAIL */}
      <div className="flex flex-col gap-2">
        <label className="text-sm text-zinc-300 font-medium">
          Your Email
        </label>

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="input-form h-12 rounded-xl border border-violet-400/40 bg-black/50 px-4 text-white outline-none transition-all duration-300 focus:border-violet-400 focus:shadow-[0_0_25px_rgba(139,92,246,0.5)]"
        />

        {errors.email && (
          <p className="text-red-400 text-xs animate-pulse">
            {errors.email}
          </p>
        )}
      </div>

      {/* MESSAGE */}
      <div className="flex flex-col gap-2">
        <label className="text-sm text-zinc-300 font-medium">
          Your Message
        </label>

        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Message"
          className="input-form rounded-xl border border-violet-400/40 bg-black/50 px-4 py-3 text-white outline-none resize-none transition-all duration-300 focus:border-violet-400 focus:shadow-[0_0_25px_rgba(139,92,246,0.5)]"
        />

        {errors.message && (
          <p className="text-red-400 text-xs animate-pulse">
            {errors.message}
          </p>
        )}
      </div>

      {/* BUTTON */}
      <CosmicSubmitButton type="submit" />

      {/* RESULT */}
      <span className="text-sm text-zinc-300">{result}</span>
    </form>
  );
}