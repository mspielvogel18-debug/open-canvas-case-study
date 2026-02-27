"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function SharedArtifactPage() {
  const { id } = useParams();
  const [artifact, setArtifact] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/share/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError("Shared artifact not found.");
        } else {
          setArtifact(data.artifact_snapshot);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load artifact.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4 text-sm text-gray-500">
          Shared via Open Canvas
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          {artifact?.type === "code" ? (
            <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-auto text-sm">
              <code>{artifact?.contents?.[artifact?.currentIndex]?.code}</code>
            </pre>
          ) : (
            <div className="prose max-w-none">
              {artifact?.contents?.[artifact?.currentIndex]?.fullMarkdown}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
