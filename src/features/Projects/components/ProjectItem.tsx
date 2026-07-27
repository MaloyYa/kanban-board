import { apiClient, type Project } from "@/core/api/apiClient";
import { Badge } from "@/shared/components/Badge";
import type { User } from "@/shared/types/User.type";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export const ProjectItem = ({
  createdAt,
  description,
  id,
  ownerId,
  status,
  title,
}: Project) => {
  const [owner, setOwner] = useState<string | null>("");

  useEffect(() => {
    const fetchOwner = async () => {
      const { data: user } = await apiClient.get<User>(`/users/${ownerId}`);
      setOwner(user.name);
    };
    fetchOwner();
  }, []);
  return (
    <Link
      to={`/projects/${id}`}
      className="flex flex-col items-center gap-3 rounded-2xl border-2 border-black p-2 transition duration-300 ease-in-out hover:scale-105 dark:border-white"
    >
      <p>{title}</p>
      <p>{description}</p>
      <div>
        <p>{owner}</p>
        <p></p>
      </div>
      <Badge status={status} />
    </Link>
  );
};
