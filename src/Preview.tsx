import { ComponentProps, Suspense, lazy } from 'react';

// Studio v7 only exports `Preview` from this entry, which must not be loaded
// with the studio config, so it's fetched the first time a preview renders.
const LazyPreview = lazy(() =>
  import(
    'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
  ).then((mod) => ({ default: mod.Preview })),
);

export const Preview = (props: ComponentProps<typeof LazyPreview>) => (
  <Suspense fallback={null}>
    <LazyPreview {...props} />
  </Suspense>
);
