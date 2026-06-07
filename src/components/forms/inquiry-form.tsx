"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

export function InquiryForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
    setLoading(false);
    setSuccess(true);
    (e.target as HTMLFormElement).reset();
  }

  if (success) return <p className="text-center text-green-600 font-semibold py-4">Inquiry sent successfully! We will contact you soon.</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div><Label>Name *</Label><Input name="name" required /></div>
        <div><Label>Phone *</Label><Input name="phone" type="tel" required /></div>
      </div>
      <div><Label>Email</Label><Input name="email" type="email" /></div>
      <div><Label>Subject</Label><Input name="subject" /></div>
      <div><Label>Message *</Label><Textarea name="message" required /></div>
      <Button type="submit" disabled={loading} className="w-full">{loading ? "Sending..." : "Send Inquiry"}</Button>
    </form>
  );
}
