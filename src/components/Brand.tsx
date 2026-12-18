import Link from "next/link";
import type { ReactNode } from "react";

import { getWhatsAppUrl, siteConfig } from "@/config/site";

import { Icon } from "./Icon";
import { logoPaths } from "./logo-paths";

const logoTones = {
  light: { head: "#7c3aed", face: "#ffffff", word: "#1e1b4b", ia: "#7c3aed", academy: "#403b68" },
  dark: { head: "#a78bfa", face: "#1e1b4b", word: "#ffffff", ia: "#a3e635", academy: "#c9c3ff" },
};

export function RobotIcon({ tone = "light" }: { tone?: keyof typeof logoTones }) {
  const c = logoTones[tone];
  return (
    <>
      <g fill={c.head}>
        <rect x="47" y="10" width="6" height="16" rx="3" />
        <rect x="10" y="24" width="80" height="64" rx="24" />
      </g>
      <path fill="#a3e635" d={logoPaths.antennaSpark} />
      <circle fill={c.face} cx="35" cy="54" r="8" />
      <path fill="#a3e635" d={logoPaths.eyeSpark} />
      <path d={logoPaths.smile} fill="none" stroke={c.face} strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

export function Logo({ tone = "light" }: { tone?: keyof typeof logoTones }) {
  const c = logoTones[tone];
  return (
    <Link className="logo" href="/#inicio" aria-label={`${siteConfig.name}, ir al inicio`}>
      <svg
        className="logo-svg"
        viewBox="0 0 255.02 80"
        role="img"
        aria-label={siteConfig.name}
        focusable="false"
      >
        <g transform="translate(4 4) scale(0.72)">
          <RobotIcon tone={tone} />
        </g>
        <path fill={c.word} d={logoPaths.word} />
        <path fill={c.ia} d={logoPaths.ia} />
        <path fill="#a3e635" d={logoPaths.dot} />
        <path fill={c.academy} d={logoPaths.academy} />
      </svg>
    </Link>
  );
}

export function WhatsAppButton({
  children,
  message,
  className = "",
}: {
  children: ReactNode;
  message?: string;
  className?: string;
}) {
  return (
    <a
      className={`button button-whatsapp ${className}`}
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" size={20} />
      {children}
      <span className="sr-only"> (se abre WhatsApp en una nueva pestaña)</span>
    </a>
  );
}

export function DemoButton({
  children = "Reserva la demo gratis",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={`button button-primary ${className}`}
      href={siteConfig.contact.demoFormUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <Icon name="arrow" size={19} />
      <span className="sr-only"> (se abre el formulario en una nueva pestaña)</span>
    </a>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <span>
            <Icon name="check" size={16} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
