import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const FilterNode = ({ id }) => (
  <BaseNode
    title="Filter"
    variant="utility"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-input` },
      { type: 'source', position: Position.Right, id: `${id}-filtered` },
    ]}
  >
    <div className="text-gray-600">Filters data</div>
  </BaseNode>
);