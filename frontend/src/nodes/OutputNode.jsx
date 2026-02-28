import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

export const OutputNode = ({ id, data }) => {
    const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
    const [outputType, setOutputType] = useState(data.outputType || 'Text');

    return (
        
        <BaseNode
            title="Output"
            variant="output"   
            handles={[{
                type: 'target',
                position: Position.Left,
                id: `${id}-value`,
            }]} >
            
            <div className="flex flex-col gap-2 text-sm">
                <label className="text-gray-700 font-medium w-14">Name:</label>
                <input
                    type="text"
                    value={currName}
                    onChange={(e) => setCurrName(e.target.value)}
                    className="flex-1 rounded-md border border-gray-300 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all duration-400 ease-in-out"
                />

                <label className="text-gray-700 font-medium w-14">Type:</label>
                    <select
                        value={outputType}
                        onChange={(e) => setOutputType(e.target.value)}
                        className="flex-1 rounded-md border border-gray-300 px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all duration-400 ease-in-out"
                    >
                        <option value="Text">Text</option>
                        <option value="File">Image</option>
                    </select>
            </div>
        </BaseNode>

    );
}
