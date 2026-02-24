// inputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';

export const InputNode = ({ id, data }) => {
    const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
    const [inputType, setInputType] = useState(data.inputType || 'Text');

    // const handleNameChange = (e) => {
    //     setCurrName(e.target.value);
    // };

    // const handleTypeChange = (e) => {
    //     setInputType(e.target.value);
    // };

    return (
        // <div style={{width: 200, height: 80, border: '1px solid black'}}>
        //   <div>
        //     <span>Input</span>
        //   </div>
        //   <div>
        //     <label>
        //       Name:
        //       <input
        //         type="text"
        //         value={currName}
        //         onChange={handleNameChange}
        //       />
        //     </label>
        //     <label>
        //       Type:
        //       <select value={inputType} onChange={handleTypeChange}>
        //         <option value="Text">Text</option>
        //         <option value="File">File</option>
        //       </select>
        //     </label>
        //   </div>
        //   <Handle
        //     type="source"
        //     position={Position.Right}
        //     id={`${id}-value`}
        //   />
        // </div>
        
        <BaseNode
            title="Input"
            handles={[{
                type: 'source',
                position: Position.Right,
                id: `${id}-value`,
            }]} >
            
            <div className="flex flex-col gap-2 text-sm">

                <label className="text-gray-700 font-medium"> Name:
                    <input type="text" value={currName} onChange={(e) => setCurrName(e.target.value)}
                        className="w-full mt-1 rounded-md border border-gray-300 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all duration-400 ease-in-out" />
                </label>

                <label className="text-gray-700 font-medium"> Type:
                        <select value={inputType} onChange={(e) => setInputType(e.target.value)}
                            className="w-full mt-1 rounded-md border border-gray-300 px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all duration-400 ease-in-out">
                            <option value="Text">Text</option>
                            <option value="File">File</option>
                    </select>
                </label>
            </div>    
        </BaseNode>
    );
}
