import { Button, Tooltip } from '@heroui/react';
import { Check, Copy } from '@gravity-ui/icons';
import { useEffect, useRef, useState } from 'react';

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setFailed(false);
    } catch {
      setFailed(true);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setCopied(false); setFailed(false); }, 1800);
  }

  const label = failed ? 'Copy failed, select the address instead' : copied ? 'Copied' : 'Copy email address';

  return (
    <Tooltip delay={200} closeDelay={0}>
      <Button isIconOnly size="sm" variant="ghost" aria-label={label} onPress={copy}>
        <span className="swap" aria-hidden="true">
          <Copy data-on={String(!copied)} width={15} height={15} />
          <Check data-on={String(copied)} width={15} height={15} style={{ color: 'var(--signal-ink)' }} />
        </span>
      </Button>
      <Tooltip.Content placement="top" offset={8}>
        <p className="mono text-xs">{label}</p>
      </Tooltip.Content>
      <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
    </Tooltip>
  );
}
