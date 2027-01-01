"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, LayoutDashboard, LogOut, Mail, MessageSquareQuote, NotebookPen, User, Wrench } from "lucide-react";
import type { Database } from "@/lib/content";
import { ProjectsPanel } from "./ProjectsPanel";
import { PostsPanel } from "./PostsPanel";
import { TestimonialsPanel } from "./TestimonialsPanel";
import { MessagesPanel } from "./MessagesPanel";
import { ProfilePanel } from "./ProfilePanel";
import { SkillsPanel } from "./SkillsPanel";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "projects", label: "Projects", icon: LayoutDashboard },
  { id: "posts", label: "Insights", icon: NotebookPen },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "messages", label: "Messages", icon: Mail },
  { id: "profile", label: "Profile", icon: User },
  { id: "skills", label: "Skills", icon: Wrench },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function AdminDashboard({ data }: { data: Database }) {
  const [tab, setTab] = useState<TabId>("projects");
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  };

  const unread = data.messages.filter((message) => !message.read).length;

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-6 lg:flex-row lg:gap-10 lg:px-8">
      <aside className="lg:w-56 lg:shrink-0">
        <div className="flex items-center justify-between lg:block">
          <div>
            <p className="mono-label !text-[9px]">Dashboard</p>
            <p className="mt-1 text-[15px] font-semibold tracking-tight">Code With Caleb</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[11.5px] text-muted hover:text-fg lg:mt-4 lg:w-full lg:justify-center"
          >
            <LogOut className="size-3.5" /> Sign out
          </button>
        </div>

        <nav className="mt-5 flex gap-1.5 overflow-x-auto pb-1 lg:mt-6 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Dashboard sections">
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-[12.5px] transition-colors",
                  active ? "bg-fg text-bg" : "text-muted hover:bg-surface hover:text-fg",
                )}
              >
                <item.icon className="size-3.5" />
                {item.label}
                {item.id === "messages" && unread > 0 && (
                  <span
                    className={cn(
                      "ml-auto rounded-full px-1.5 py-0.5 font-mono text-[9px]",
                      active ? "bg-bg/20 text-bg" : "bg-mint/20 text-mint",
                    )}
                  >
                    {unread}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <Link
          href="/"
          className="mt-6 hidden items-center gap-1.5 text-[11.5px] text-muted hover:text-fg lg:inline-flex"
        >
          View site <ArrowUpRight className="size-3" />
        </Link>
      </aside>

      <section className="min-w-0 flex-1 rounded-2xl border border-line bg-surface/30 p-5 sm:p-7">
        {tab === "projects" && <ProjectsPanel projects={data.projects} />}
        {tab === "posts" && <PostsPanel posts={data.posts} />}
        {tab === "testimonials" && <TestimonialsPanel testimonials={data.testimonials} />}
        {tab === "messages" && <MessagesPanel messages={data.messages} />}
        {tab === "profile" && <ProfilePanel profile={data.profile} />}
        {tab === "skills" && <SkillsPanel skillGroups={data.skillGroups} />}
      </section>
    </div>
  );
}
