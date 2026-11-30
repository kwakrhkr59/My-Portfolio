"use client";

import { Mail, Github, Linkedin, FileText, User } from "lucide-react";
import Image from "next/image";
import { useLang } from "@/components/layout/LanguageProvider";

const profileData = {
  imageUrl: "/profile.jpg",
  email: "kwakrhkr59@gmail.com",
  github: "https://github.com/kwakrhkr59",
  linkedin: "https://linkedin.com/in/hyeonjeong-kwak",
  cv: "/CV_Hyeonjeong Kwak.pdf",
};

const Profile = () => {
  const { t } = useLang();
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-background-subtle"
    >
      <div className="container mx-auto px-4 text-center">
        <div className="bg-surface rounded-xl p-8 shadow-lg border border-line max-w-2xl mx-auto transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
          <div className="relative w-36 h-36 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary-500 dark:border-accent-500 shadow-lg">
            {profileData.imageUrl ? (
              <Image
                src={profileData.imageUrl}
                alt={t.profile.name}
                className="w-full h-full object-cover"
                width={500}
                height={500}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted-strong text-foreground-subtle">
                <User className="w-16 h-16" />
              </div>
            )}
            <div className="absolute inset-0 rounded-full ring-2 ring-primary-300 dark:ring-accent-700 animate-pulse-slow"></div>
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent leading-tight">
            {t.profile.name}
          </h1>
          <p className="text-xl text-foreground-secondary mb-2">
            {t.profile.role}
          </p>
          <p className="text-md text-foreground-muted mb-4">
            {t.profile.university}
          </p>
          <p className="text-lg italic text-foreground mb-6 max-w-lg mx-auto">
            &quot;{t.profile.tagline}&quot;
          </p>
          <p className="text-base text-foreground-muted mb-8 leading-relaxed max-w-lg mx-auto whitespace-pre-line">
            {t.profile.description}
          </p>

          {profileData.cv && (
            <div className="mt-8 mb-8">
              <a
                href={profileData.cv}
                download
                className="inline-flex items-center gap-2 px-8 py-3 bg-inverse hover:bg-inverse-hover text-inverse-foreground rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-md"
              >
                <FileText className="w-5 h-5" />
                {t.profile.cv}
              </a>
            </div>
          )}

          {/* Social Links */}
          <div className="flex justify-center space-x-6 text-foreground-secondary mt-8">
            {profileData.email && (
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-all duration-200 hover:scale-110 hover:text-link"
              >
                <Mail className="w-8 h-8" />
              </a>
            )}
            {profileData.github && (
              <a
                href={profileData.github}
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-all duration-200 hover:scale-110 hover:text-foreground"
              >
                <Github className="w-8 h-8" />
              </a>
            )}
            {profileData.linkedin && (
              <a
                href={profileData.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-all duration-200 hover:scale-110 hover:text-link-hover"
              >
                <Linkedin className="w-8 h-8" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
