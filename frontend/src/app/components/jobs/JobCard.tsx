import { formatDate } from "@/lib/formatDate";
import { Job } from "@/types/api";
import { HandCoins } from "lucide-react";
import Link from 'next/link'
interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const formattedDate = formatDate(job.publication_date);
  return (
    <div className="rounded-sm border p-2 bg-white">
      <h4 className="font-bold mb-1">{job.title}</h4>
      <p className="mb-2">{job.company_name}</p>
      {job.salary && (
        <div className="flex gap-1 items-center mb-2">
          <HandCoins />
          <p>{job.salary}</p>
        </div>
      )}
      <div className="flex justify-between items-center">
        <p className="text-gray-600">{formattedDate}</p>
        <Link className="underline text-blue-600" href={`/jobs/${job.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}
