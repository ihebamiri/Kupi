// One colour per family of object, shared by the Map and the Build canvas, so
// a diagram reads at a glance: workloads orange, networking cyan, config
// violet, storage blue, autoscaling green.

const FAMILY: Record<string, string> = {
  Deployment: "work",
  StatefulSet: "work",
  DaemonSet: "work",
  ReplicaSet: "work",
  Job: "work",
  CronJob: "work",
  Pod: "work",
  Service: "net",
  Ingress: "net",
  HTTPRoute: "net",
  ConfigMap: "config",
  Secret: "config",
  PersistentVolumeClaim: "storage",
  HorizontalPodAutoscaler: "scale",
};

const TILE: Record<string, string> = {
  work: "bg-accent/15 text-accent",
  net: "bg-accent-2/15 text-accent-2",
  config: "bg-violet/15 text-violet",
  storage: "bg-dev/15 text-dev",
  scale: "bg-good/15 text-good",
};

/** Classes for a kind's icon tile. */
export function kindTile(kind: string): string {
  return TILE[FAMILY[kind] ?? ""] ?? "bg-panel-2 text-muted";
}
