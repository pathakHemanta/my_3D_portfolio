import { lazy, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { styles } from "../styles";
import { github, linkedin } from "../constants";
import { SectionWrapper } from "../hoc";
import InViewMount from "./InViewMount";

const EarthCanvas = lazy(() => import("./canvas/Earth"));
const service = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID?.trim();
const template = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID?.trim();
const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY?.trim();
const sendingText = "Sending…";
const canSend = Boolean(service && template && publicKey);
const inputClass = "mt-2 block w-full rounded-lg bg-tertiary p-4 text-white";

function ContactForm() {
  const sending = useRef(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const email = fields.get("email").trim();
    const message = fields.get("message").trim();
    if (!name || !email || !message) {
      setStatus("Please enter your name, email and message.");
      return;
    }

    sending.current = true;
    setStatus(sendingText);
    try {
      // The EmailJS template owns the fixed destination address.
      await emailjs.send(
        service,
        template,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          to_name: "Hemanta Pathak",
          message,
        },
        publicKey,
      );
      form.reset();
      setStatus("Thanks for your message. I’ll get back to you soon.");
    } catch {
      setStatus("Your message didn’t go through. Please try again or reach me on LinkedIn.");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      <fieldset disabled={status === sendingText} className="space-y-5">
        <label className="block">
          Name
          <input className={inputClass} name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="block">
          Email
          <input
            className={inputClass}
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </label>
        <label className="block">
          Message
          <textarea className={inputClass} name="message" rows={5} maxLength={3000} required />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-[#7041cd] px-6 py-3 font-semibold disabled:opacity-60"
        >
          Send message
        </button>
      </fieldset>
      <p className="mt-4 text-sm" role="status">
        {status}
      </p>
    </form>
  );
}

function Contact() {
  return (
    <div className="grid items-center gap-6 md:grid-cols-2">
      <div className="min-w-0 rounded-2xl bg-black-100 p-6 sm:p-9">
        <h2 className={styles.sectionHeadText}>Contact</h2>
        <p className="mt-5 leading-7 text-[#d2d0e3]">
          Have a project in mind or a question about my work? Send me a message on LinkedIn
          {canSend ? " or use the form below" : ""}.
        </p>
        <div className="mt-5 flex gap-6 font-semibold text-[#bc9bff]">
          <a href={linkedin} className="hover:underline">
            LinkedIn ↗
          </a>
          <a href={github} className="hover:underline">
            GitHub ↗
          </a>
        </div>
        {canSend && <ContactForm />}
      </div>
      <InViewMount
        className="relative mx-auto aspect-square w-full max-w-[480px]"
        poster="/planet/poster.webp"
      >
        {(onReady) => <EarthCanvas onReady={onReady} />}
      </InViewMount>
    </div>
  );
}

export default SectionWrapper(Contact, "contact");
