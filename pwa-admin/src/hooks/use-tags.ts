import { useState, useEffect } from "react";
import { getTags } from "@/api/reference";

export function useTags() {
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    getTags()
      .then((res) => setTags(res.tags.map((t) => t.name)))
      .catch(() => {});
  }, []);

  return tags;
}
