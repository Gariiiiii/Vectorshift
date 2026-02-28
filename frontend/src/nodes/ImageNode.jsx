import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const ImageNode = ({ id }) => (
    <BaseNode
        title="Image"
        variant="process"
        handles={[
            { type: 'target', position: Position.Left, id: `${id}-in` },
            { type: 'source', position: Position.Right, id: `${id}-out` }
        ]} >
        
        <div className="text-sm text-gray-600 font-medium p-1">
            Handles image content.
        </div>

    </BaseNode>
);
