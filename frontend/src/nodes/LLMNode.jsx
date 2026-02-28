
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

export const LLMNode = ({ id, data }) => {
  
    return (
        <BaseNode
            title="LLM"
            variant="process"   
            handles={[
                { type: 'target', position: Position.Left, id: `${id}-system`, style: { top: `${100 / 3}%` } },
                { type: 'target', position: Position.Left, id: `${id}-prompt`, style: { top: `${200 / 3}%` } },
                { type: 'source', position: Position.Right, id: `${id}-response` },
            ]} >
            <div className="text-sm text-gray-600 font-medium">
                This is a <span className="font-semibold text-blue-600">LLM</span>.
            </div>
        </BaseNode>
    );
}
