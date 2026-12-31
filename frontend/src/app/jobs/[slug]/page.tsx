import { Suspense } from "react";


export default function Page({ params }: PageProps<'/jobs/[slug]'>) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <JobDetails params={params} />
    </Suspense>
  );
}

async function JobDetails({ params }:  Pick<PageProps<"/jobs/[slug]">, "params">) {
  const { slug } = await params;

  return <div>Job ID: {slug}</div>;
}