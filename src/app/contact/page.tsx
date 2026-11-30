"use client";

import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Phone,
  MessageSquare,
  Send,
  User,
  AtSign,
  FileText,
} from "lucide-react";
import { useState } from "react";
import { useLang } from "@/components/layout/LanguageProvider";
import { PageShell, PageHeader } from "@/components/layout/PageShell";

const contactData = {
  email: "kwakrhkr59@gmail.com",
  github: "https://github.com/kwakrhkr59",
  linkedin: "https://linkedin.com/in/hyeonjeong-kwak",
};

const ContactPage = () => {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        const errorData = await response.json();
        console.error("API error:", errorData.message);
        setStatus("error");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("error");
    }
  };

  return (
    <PageShell>
      <PageHeader page="contact" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className="lg:col-span-1">
          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-line/50 h-full">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {t.contact.connect}
              </h2>
              <p className="text-foreground-muted">
                {t.contact.ready}
              </p>
            </div>

            <div className="space-y-6">
              <div className="group cursor-pointer">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-field group-hover:bg-primary-soft transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-soft rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-link" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-foreground-subtle font-medium">
                      {t.contact.email}
                    </p>
                    <a
                      href={`mailto:${contactData.email}`}
                      className="text-foreground hover:text-link transition-colors font-medium text-base sm:text-lg break-words"
                    >
                      {contactData.email}
                    </a>
                  </div>
                </div>
              </div>
              <div className="group">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-field group-hover:bg-danger-soft transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-danger-soft rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6 text-danger-text" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-foreground-subtle font-medium">
                      {t.contact.location}
                    </p>
                    <p className="text-foreground font-medium text-base sm:text-lg break-words">
                      {t.contact.locationValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-line">
              <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
                {t.contact.follow}
              </h3>
              <div className="flex justify-center space-x-4">
                <a
                  href={contactData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-muted dark:bg-muted-strong rounded-xl flex items-center justify-center hover:bg-inverse group transition-all duration-300 transform hover:scale-110"
                >
                  <Github className="w-6 h-6 text-foreground-secondary group-hover:text-inverse-foreground transition-colors" />
                </a>
                <a
                  href={contactData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-primary-soft rounded-xl flex items-center justify-center hover:bg-primary-600 group transition-all duration-300 transform hover:scale-110"
                >
                  <Linkedin className="w-6 h-6 text-link group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-surface/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-line/50">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {t.contact.sendTitle}
              </h2>
              <p className="text-foreground-muted">
                {t.contact.sendDesc}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-foreground-secondary mb-2"
                  >
                    {t.contact.name}
                  </label>
                  <div className="relative">
                    <User
                      className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                        focusedField === "name"
                          ? "text-link"
                          : "text-foreground-subtle"
                      }`}
                    />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full pl-11 pr-4 py-3 bg-field border border-line-strong rounded-xl focus:ring-2 focus:ring-ring focus:border-transparent outline-none text-foreground transition-all duration-200"
                      placeholder={t.contact.namePlaceholder}
                    />
                  </div>
                </div>

                <div className="relative">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-foreground-secondary mb-2"
                  >
                    {t.contact.yourEmail}
                  </label>
                  <div className="relative">
                    <AtSign
                      className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                        focusedField === "email"
                          ? "text-link"
                          : "text-foreground-subtle"
                      }`}
                    />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full pl-11 pr-4 py-3 bg-field border border-line-strong rounded-xl focus:ring-2 focus:ring-ring focus:border-transparent outline-none text-foreground transition-all duration-200"
                      placeholder={t.contact.emailPlaceholder}
                    />
                  </div>
                </div>
              </div>

              <div className="relative">
                <label
                  htmlFor="subject"
                  className="block text-sm font-semibold text-foreground-secondary mb-2"
                >
                  {t.contact.subject}
                </label>
                <div className="relative">
                  <FileText
                    className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                      focusedField === "subject"
                        ? "text-link"
                        : "text-foreground-subtle"
                    }`}
                  />
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("subject")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full pl-11 pr-4 py-3 bg-field border border-line-strong rounded-xl focus:ring-2 focus:ring-ring focus:border-transparent outline-none text-foreground transition-all duration-200"
                    placeholder={t.contact.subjectPlaceholder}
                  />
                </div>
              </div>

              <div className="relative">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-foreground-secondary mb-2"
                >
                  {t.contact.message}
                </label>
                <div className="relative">
                  <MessageSquare
                    className={`absolute left-3 top-3 w-5 h-5 transition-colors duration-200 ${
                      focusedField === "message"
                        ? "text-link"
                        : "text-foreground-subtle"
                    }`}
                  />
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full pl-11 pr-4 py-3 bg-field border border-line-strong rounded-xl focus:ring-2 focus:ring-ring focus:border-transparent outline-none text-foreground resize-none transition-all duration-200"
                    placeholder={t.contact.messagePlaceholder}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {status === "sending" ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t.contact.sending}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t.contact.send}
                  </>
                )}
              </button>

              {status === "success" && (
                <div className="p-4 bg-success-soft border border-success-soft-line rounded-xl">
                  <p className="text-success-soft-foreground text-center font-medium">
                    {t.contact.success}
                  </p>
                </div>
              )}

              {status === "error" && (
                <div className="p-4 bg-danger-soft border border-danger-soft-line rounded-xl">
                  <p className="text-danger-soft-foreground text-center font-medium">
                    {t.contact.error}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default ContactPage;
