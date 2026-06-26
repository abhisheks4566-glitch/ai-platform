// lib/pipelineModules.ts

export interface PipelineModule {
  nodeId: string;
  title: string;
  description: string;
  metric: { value: string; label: string };
  span: 'lg' | 'md' | 'sm'; // bento sizing hint, desktop only
}

export const PIPELINE_MODULES: PipelineModule[] = [
  {
    nodeId: 'NODE-A1',
    title: 'AI Inference Engine',
    description:
      'Route every event through a model ensemble that classifies, scores, and enriches data in-flight, before it ever reaches storage.',
    metric: { value: '38ms', label: 'p99 inference latency' },
    span: 'lg',
  },
  {
    nodeId: 'NODE-A2',
    title: 'Schema-Aware Ingest',
    description:
      'Connectors infer schema drift automatically and quarantine malformed records instead of failing the whole run.',
    metric: { value: '180+', label: 'native source connectors' },
    span: 'sm',
  },
  {
    nodeId: 'NODE-A3',
    title: 'Adaptive Backpressure',
    description:
      'Pipelines throttle upstream producers in real time when a downstream node slows down, so nothing silently drops.',
    metric: { value: '0', label: 'dropped events under load' },
    span: 'sm',
  },
  {
    nodeId: 'NODE-A4',
    title: 'Versioned Transforms',
    description:
      'Every transform step is content-addressed and versioned, so you can replay last Tuesday’s logic against today’s data.',
    metric: { value: '∞', label: 'replayable history' },
    span: 'md',
  },
  {
    nodeId: 'NODE-A5',
    title: 'Audit & Lineage Graph',
    description:
      'Trace any output field back through every node it passed, with a queryable lineage graph for compliance reviews.',
    metric: { value: '100%', label: 'field-level traceability' },
    span: 'md',
  },
];
