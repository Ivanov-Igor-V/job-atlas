import { Job } from "@/types/api";
interface JobCardProps {
    job: Job;
}


export default function JobCard({ job }: JobCardProps) {
    return <div>{job.title}</div>;
}