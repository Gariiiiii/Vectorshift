import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const MathNode = ({ id }) => (
  <BaseNode
    title="Math"
    variant="process"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-a` },
      { type: 'target', position: Position.Left, id: `${id}-b`, style: { top: 50 } },
      { type: 'source', position: Position.Right, id: `${id}-result` },
    ]}
  >
    <div className="text-gray-600">Performs math operations</div>
  </BaseNode>
);