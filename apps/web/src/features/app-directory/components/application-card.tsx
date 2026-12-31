import { Badge, buttonVariants, Card } from '@repo/ui';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_ICONS } from '../functions/application-icons';
import { CATEGORY_LABELS, STATUS_LABELS } from '../functions/application-labels';
import type { Application } from '../types/application';

export function ApplicationCard({ application }: { application: Application }) {
  const Icon = CATEGORY_ICONS[application.category];
  const action = application.kind === 'api' ? 'マニフェストを開く' : 'サイトを開く';

  return (
    <Card className="h-full gap-4 rounded-2xl p-4 transition-colors hover:border-primary/40 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="text-xs font-medium text-muted-foreground">
          {CATEGORY_LABELS[application.category]}
        </span>
        {application.status === 'beta' ? (
          <Badge variant="secondary">{STATUS_LABELS.beta}</Badge>
        ) : null}
      </div>

      <div className="min-w-0">
        <h3 className="text-lg font-bold tracking-tight">
          <a
            className="underline-offset-4 hover:text-primary hover:underline focus-visible:underline"
            href={`/products/${application.slug}/`}
          >
            {application.name}
          </a>
        </h3>
        <p className="mt-1 font-mono text-xs wrap-anywhere text-muted-foreground">
          {application.host}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {application.description}
        </p>
      </div>

      <div className="mt-auto border-t pt-3">
        <a
          aria-label={`${application.name} の${action}`}
          className={buttonVariants({ variant: 'outline' })}
          href={`https://${application.host}/`}
        >
          {action}
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </Card>
  );
}
