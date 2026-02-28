import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const APINode = ({ id }) => (
  <BaseNode
    title="API"
    variant="utility"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-request` },
      { type: 'source', position: Position.Right, id: `${id}-response` },
    ]}
  >
    <div className="text-gray-600">Calls external API</div>
  </BaseNode>
);