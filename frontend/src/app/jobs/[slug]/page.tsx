import { Suspense } from "react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <JobDetails params={params} />
    </Suspense>
  );
}

async function JobDetails({ params }: PageProps) {
  const { slug } = await params;

  return <div>Job ID: {slug}</div>;
}