import { Github, MessageCircleMore, Twitter } from "lucide-react";
import type { SocialLinks as SocialLinksModel } from "../types/models";
import { Button } from "./ui/button";

interface SocialLinksProps {
  links: SocialLinksModel;
}

export function SocialLinks({ links }: SocialLinksProps) {
  const items = [
    {
      id: "telegram",
      href: links.telegram,
      label: "Telegram",
      icon: <MessageCircleMore className="h-4 w-4" />
    },
    {
      id: "github",
      href: links.github,
      label: "GitHub",
      icon: <Github className="h-4 w-4" />
    },
    {
      id: "x",
      href: links.x,
      label: "X",
      icon: <Twitter className="h-4 w-4" />
    }
  ].filter((item) => item.href);

  if (!items.length) {
    return (
      <p className="text-sm text-muted">
        Add your Telegram, GitHub, and X links in Settings to show your contact links here.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
        >
          <Button variant="secondary" size="sm" iconLeft={item.icon}>
            {item.label}
          </Button>
        </a>
      ))}
    </div>
  );
}
