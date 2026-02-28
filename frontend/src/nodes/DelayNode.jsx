import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const DelayNode = ({ id }) => (
  <BaseNode
    title="Delay"
    variant="utility"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-input` },
      { type: 'source', position: Position.Right, id: `${id}-output` },
    ]}
  >
    <div className="text-gray-600">Delays processing</div>
  </BaseNode>
);