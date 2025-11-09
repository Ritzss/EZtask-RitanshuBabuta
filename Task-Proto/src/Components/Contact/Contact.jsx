import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";

const API_URL = "https://vernanbackend.ezlab.in/api/contact-us/";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [respMsg, setRespMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    setRespMsg("");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setRespMsg("Form Submitted");
        setForm({ name: "", email: "", phone: "", message: "" });
        setErrors({});
      } else {
        setStatus("error");
        setRespMsg("Submission failed. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setRespMsg("Network error. Try again later.");
    }
  };

  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center px-6 py-16">
        <article className="self-end">
            <Navbar />
        </article>
      <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* LEFT STATIC TEXT */}
        <div className="text-gray-800 text-[18px] leading-7">
          <p>
            Whether you have an idea, a question, or simply want to explore how V can work with you —
            we’re just a message away.
          </p>
          <p className="mt-4">Let’s catch up over coffee.</p>
          <p className="mt-2">Great stories always begin with a good conversation.</p>
        </div>

        {/* FORM */}
        <div className="w-full md:w-[85%] mx-auto border rounded-md p-8 shadow-sm">
          <h2 className="text-[28px] text-center mb-1">Join the Story</h2>
          <p className="text-center text-gray-600 mb-6">
            Ready to bring your vision to life? Let’s talk
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name*"
                className={`w-full border p-3 rounded-sm ${
                  errors.name ? "border-red-500" : ""
                }`}
              />
              {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
            </div>

            <div>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email*"
                className={`w-full border p-3 rounded-sm ${
                  errors.email ? "border-red-500" : ""
                }`}
              />
              {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
            </div>

            <div>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="w-full border p-3 rounded-sm"
              />
            </div>

            <div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="Your message*"
                className={`w-full border p-3 rounded-sm ${
                  errors.message ? "border-red-500" : ""
                }`}
              />
              {errors.message && <p className="text-red-600 text-sm">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-[#F15D2B] text-white rounded-full px-6 py-2 w-max mx-auto mt-2 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Submit"}
            </button>
          </form>

          {status === "success" && (
            <p className="text-green-600 text-center mt-4">{respMsg}</p>
          )}
          {status === "error" && (
            <p className="text-red-600 text-center mt-4">{respMsg}</p>
          )}

          <div className="mt-6 text-center text-sm text-gray-700">
            <a href="mailto:vernia@varnanfilms.co.in" className="underline">
              vernia@varnanfilms.co.in
            </a>{" "}
            • <span>+91 98718 84567</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
