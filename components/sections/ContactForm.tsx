"use client";

import { useActionState } from "react";
import { sendMessageAction, type MsgState } from "@/app/actions";

const initial: MsgState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessageAction, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="py-10 text-center font-serif text-2xl italic text-flare">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-5 text-left sm:grid-cols-2">
      <label className="field">
        <span>Name</span>
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field sm:col-span-2">
        <span>Message</span>
        <textarea name="message" rows={4} required />
      </label>
      {/* Honeypot: real visitors never see or fill this. */}
      <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={pending} className="pill pill-solid disabled:opacity-60">
          {pending ? "Sending" : "Send message"}
        </button>
        {state.status === "error" ? (
          <p role="alert" className="text-sm text-ember">
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
