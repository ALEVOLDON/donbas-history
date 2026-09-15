import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { answerGuide, guidePrompts, type GuideMessage } from "@/data/guide";
import { useEra } from "@/data/use-era";
import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocale, useT } from "@/i18n";

export function GuideFab() {
  const open = useAppStore((s) => s.guideOpen);
  const setOpen = useAppStore((s) => s.setGuideOpen);
  const t = useT();
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={cn(
        "fixed z-40 size-12 rounded-full inline-flex items-center justify-center",
        "right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-8 md:right-8",
        "bg-parchment text-accent-foreground hover:bg-foreground",
        "shadow-elev",
      )}
      aria-expanded={open}
      aria-label={open ? t.guideClose : t.guideOpen}
    >
      {open ? <X className="size-4" /> : <MessageCircle className="size-4" />}
    </button>
  );
}

export function GuidePanel() {
  const open = useAppStore((s) => s.guideOpen);
  const setOpen = useAppStore((s) => s.setGuideOpen);
  const era = useEra();
  const locale = useLocale();
  const t = useT();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<GuideMessage[]>([]);
  const endRef = useRef<HTMLDivElement>(null);
  const prompts = guidePrompts(era, locale);

  useEffect(() => {
    setMessages([
      {
        role: "guide",
        text: t.guideGreeting(era.title, era.date, era.period),
      },
    ]);
  }, [era.id, era.title, era.date, era.period, t, locale]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function ask(q: string) {
    const text = q.trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      { role: "user", text },
      { role: "guide", text: answerGuide(text, era, locale) },
    ]);
    setInput("");
  }

  return (
    <aside
      className={cn(
        "fixed z-50 flex flex-col bg-card",
        "right-0 top-0 h-dvh w-full max-w-md",
        "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        open ? "translate-x-0" : "translate-x-full",
      )}
      aria-hidden={!open}
    >
      <header className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <p className="text-sm text-muted">{t.guideTitle}</p>
          <p className="display text-xl text-parchment">{era.title}</p>
        </div>
        <Button variant="quiet" size="icon" onClick={() => setOpen(false)} aria-label={t.close}>
          <X className="size-5" />
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
        {messages.map((m, i) => (
          <div
            key={`${m.role}-${i}`}
            className={cn(
              "max-w-[92%] px-4 py-3 text-sm leading-relaxed",
              m.role === "guide"
                ? "self-start bg-raised text-foreground"
                : "self-end bg-parchment/12 text-parchment",
            )}
          >
            {m.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="px-5 pb-2 flex flex-wrap gap-2">
        {prompts.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => ask(p)}
            className="px-3 py-2 text-sm text-muted shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-parchment)_14%,transparent)] hover:text-parchment"
          >
            {p}
          </button>
        ))}
      </div>

      <form
        className="flex gap-2 p-5"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          suppressHydrationWarning
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.guidePlaceholder}
          className="h-12 flex-1 bg-raised px-4 text-sm text-foreground placeholder:text-subtle shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-parchment)_12%,transparent)] focus:outline-none focus:ring-2 focus:ring-accent/50"
        />
        <Button type="submit" variant="bronze" size="icon" aria-label={t.send}>
          <Send className="size-4" />
        </Button>
      </form>
    </aside>
  );
}
