import { useId, useMemo } from 'react';
import { buildCategoryOptions } from '../functions/application-labels';
import { useApplicationFilter } from '../hooks/use-application-filter';
import { useApplications } from '../hooks/use-applications';
import { ApplicationCard } from './application-card';
import { ApplicationFilter } from './application-filter';

export function ApplicationList({
  heading = 'アプリケーション',
  route = 'apps',
  sectionId,
}: {
  heading?: string;
  route?: 'apps' | 'home';
  sectionId?: string;
} = {}) {
  const headingId = useId();
  const applications = useApplications();
  const { category, query, setCategory, setQuery, visibleApplications } = useApplicationFilter(
    applications,
    route,
  );

  const options = useMemo(() => buildCategoryOptions(applications), [applications]);

  return (
    <section aria-labelledby={headingId} className="min-w-0 scroll-mt-20" id={sectionId}>
      <h2 className="mb-5 text-2xl font-bold tracking-tight" id={headingId}>
        {heading}
      </h2>

      <ApplicationFilter
        category={category}
        onCategoryChange={setCategory}
        onQueryChange={setQuery}
        options={options}
        query={query}
      />

      <p aria-live="polite" className="mb-4 font-mono text-xs text-muted-foreground">
        {visibleApplications.length}件を表示中（全{applications.length}件）
      </p>

      {visibleApplications.length === 0 ? (
        <p className="rounded-xl border border-dashed p-8 text-center leading-relaxed text-muted-foreground">
          条件に一致するアプリケーションはありません。検索語やカテゴリを変更してください。
        </p>
      ) : (
        <ul className="grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
          {visibleApplications.map((application) => (
            <li key={application.host}>
              <ApplicationCard application={application} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
