import { Button, Tooltip } from '@heroui/react';
import { Moon, Sun } from '@gravity-ui/icons';
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }, []);

  const next: Theme = theme === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${next} theme`;

  function toggle() {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(next);
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    setTheme(next);
  }

  return (
    <Tooltip delay={400} closeDelay={0}>
      <Button isIconOnly size="sm" variant="ghost" aria-label={label} onPress={toggle}>
        <span className="swap" aria-hidden="true">
          <Moon data-on={String(theme !== 'dark')} width={15} height={15} />
          <Sun data-on={String(theme === 'dark')} width={15} height={15} />
        </span>
      </Button>
      <Tooltip.Content placement="bottom" offset={8}>
        <p className="mono text-xs">{label}</p>
      </Tooltip.Content>
    </Tooltip>
  );
}
