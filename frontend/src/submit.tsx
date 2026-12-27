import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useStore } from "./store";
import { CheckCircle, XCircle, Loader2, Play } from "lucide-react";

type PipelineResult = {
  num_nodes: number;
  num_edges: number;
  is_dag: boolean;
};

async function parsePipeline(data: { nodes: unknown[]; edges: unknown[] }) {
  const response = await fetch(new URL("/pipelines/parse", import.meta.env.VITE_API_URL || "http://localhost:8000"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    if (response.status === 422) throw new Error("Check for duplicate nodes or disconnected edge endpoints.");
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json() as Promise<PipelineResult>;
}

export function SubmitButton() {
  const [open, setOpen] = useState(false);
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const mutation = useMutation({
    mutationFn: parsePipeline,
    onSuccess: () => setOpen(true),
    onError: () => setOpen(true),
  });

  const handleSubmit = () => {
    mutation.mutate({ nodes, edges });
  };

  const result = mutation.data;

  return (
    <>
      <Button onClick={handleSubmit} disabled={mutation.isPending}>
        {mutation.isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Play className="mr-2 h-4 w-4" aria-hidden="true" />
        )}
        {mutation.isPending ? "Analyzing..." : "Run Pipeline"}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Pipeline Analysis</DialogTitle>
            <DialogDescription>
              Results from parsing your pipeline
            </DialogDescription>
          </DialogHeader>

          {mutation.isError && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{mutation.error?.message}</AlertDescription>
            </Alert>
          )}

          {result && (
            <div className="grid gap-2">
              <Alert>
                <CheckCircle className="text-primary" />
                <AlertTitle>Nodes</AlertTitle>
                <AlertDescription>
                  {result.num_nodes} node{result.num_nodes !== 1 ? "s" : ""} in
                  pipeline
                </AlertDescription>
              </Alert>

              <Alert>
                <CheckCircle className="text-primary" />
                <AlertTitle>Edges</AlertTitle>
                <AlertDescription>
                  {result.num_edges} edge{result.num_edges !== 1 ? "s" : ""} in
                  pipeline
                </AlertDescription>
              </Alert>

              <Alert variant={result.is_dag ? "default" : "destructive"}>
                {result.is_dag ? (
                  <CheckCircle className="text-primary" />
                ) : (
                  <XCircle />
                )}
                <AlertTitle>Directed Acyclic Graph</AlertTitle>
                <AlertDescription>
                  {result.is_dag
                    ? "Your pipeline is a valid DAG"
                    : "Your pipeline contains cycles and is not a DAG"}
                </AlertDescription>
              </Alert>
            </div>
          )}

          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    </>
  );
}
