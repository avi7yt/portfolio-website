import { ToggleButton, ToggleButtonGroup } from '@heroui/react';
import { useState } from 'react';
import type { Key } from 'react';

type Img = { src: string; srcset?: string; width: number; height: number; alt: string };

interface Props {
  name: string;
  full: Img;
  detail: Img;
  caption: string;
  eager?: boolean;
}

export default function ProjectShot({ name, full, detail, caption, eager }: Props) {
  const [view, setView] = useState<'full' | 'detail'>('full');

  const img = (which: 'full' | 'detail', data: Img) => (
    <img
      src={data.src}
      srcSet={data.srcset}
      sizes="(max-width: 46rem) 100vw, 46rem"
      width={data.width}
      height={data.height}
      alt={data.alt}
      data-view={which}
      data-active={String(view === which)}
      aria-hidden={view !== which}
      loading={eager && which === 'full' ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager && which === 'full' ? { fetchPriority: 'high' as const } : {})}
    />
  );

  return (
    <figure className="shot">
      <div className="shot__frame">
        {img('full', full)}
        {img('detail', detail)}
      </div>
      <div className="shot__bar">
        <figcaption>{view === 'detail' ? caption : `The ${name} landing page.`}</figcaption>
        <ToggleButtonGroup
          aria-label={`${name} screenshot view`}
          size="sm"
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={new Set<Key>([view])}
          onSelectionChange={(keys) => {
            const k = [...keys][0];
            if (k === 'full' || k === 'detail') setView(k);
          }}
        >
          <ToggleButton id="full" className="mono text-xs">Page</ToggleButton>
          <ToggleButton id="detail" className="mono text-xs">
            <ToggleButtonGroup.Separator />
            Detail
          </ToggleButton>
        </ToggleButtonGroup>
      </div>
    </figure>
  );
}
