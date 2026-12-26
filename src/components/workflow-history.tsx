
"use client";

import { useEffect, useState } from "react";
import { Clock, Workflow, RefreshCw } from "lucide-react";

interface WorkflowRecord {
  id: string;
  name: string;
  workflow_json: {
    nodes: any[];
    edges: any[];
  };
  created_at: string;
  updated_at: string;
}

interface WorkflowHistoryProps {
  onLoadWorkflow: (workflow: WorkflowRecord) => void;
}

export function WorkflowHistory({
  onLoadWorkflow,
}: WorkflowHistoryProps) {
  const [workflows, setWorkflows] = useState<WorkflowRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWorkflows = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/workflows");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch workflows");
      }

      setWorkflows(data.workflows || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  const formatDate = (date: string) =>
    new Date(date).toLocaleString();

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Workflow History
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View and restore your previously saved workflows.
          </p>
        </div>

        <button
          onClick={fetchWorkflows}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-warm-border bg-card px-4 py-2 text-sm hover:bg-muted disabled:opacity-50"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">
          Loading your workflows...
        </p>
      ) : error ? (
        <div className="rounded-xl border border-destructive/30 p-5">
          <p className="text-sm text-destructive">{error}</p>
          <button
            onClick={fetchWorkflows}
            className="mt-3 text-sm underline"
          >
            Try again
          </button>
        </div>
      ) : workflows.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-warm-border">
          <Workflow className="mb-4 h-10 w-10 text-muted-foreground" />
          <h2 className="font-semibold text-foreground">
            No saved workflows yet
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Save a workflow from your canvas to see it here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {workflows.map((workflow) => (
            <div
              key={workflow.id}
              className="rounded-2xl border border-warm-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                  <Workflow className="h-5 w-5 text-foreground" />
                </div>

                <span className="text-xs text-muted-foreground">
                  {workflow.workflow_json?.nodes?.length ?? 0} nodes
                </span>
              </div>

              <h3 className="truncate font-semibold text-foreground">
                {workflow.name}
              </h3>

              <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5" />
                  Created: {formatDate(workflow.created_at)}
                </p>
                <p>
                  Updated: {formatDate(workflow.updated_at)}
                </p>
              </div>

              <button
                onClick={() => onLoadWorkflow(workflow)}
                className="mt-5 w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Open Workflow
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
