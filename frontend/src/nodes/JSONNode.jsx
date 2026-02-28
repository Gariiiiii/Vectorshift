import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const JSONNode = ({ id }) => (
  <BaseNode
    title="JSON Parser"
    variant="utility"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-json` },
      { type: 'source', position: Position.Right, id: `${id}-output` },
    ]}
  >
    <div className="text-gray-600">Parses JSON</div>
  </BaseNode>
);