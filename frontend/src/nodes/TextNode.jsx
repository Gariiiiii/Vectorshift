// textNode.js

import { useState, useEffect } from "react";
import { Handle, Position } from "reactflow";
import BaseNode from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);

  // Extract variable names
  const extractVariables = (text) => {
    const regex = /{{\s*([a-zA-Z_$][\w$]*)\s*}}/g;
    const found = new Set();
    let match;

    while ((match = regex.exec(text)) !== null) {
      found.add(match[1]);
    }

    return Array.from(found);
  };

  useEffect(() => {
    const vars = extractVariables(currText);
    setVariables(vars);
  }, [currText]);

  // Dynamic height & width
  const dynamicHeight = Math.min(200 + currText.length * 0.2, 300);
  const dynamicWidth = Math.min(200 + currText.length * 0.1, 400);

  return (
    // <div style={{width: 200, height: 80, border: '1px solid black'}}>
    //   <div>
    //     <span>Text</span>
    //   </div>
    //   <div>
    //     <label>
    //       Text:
    //       <input
    //         type="text"
    //         value={currText}
    //         onChange={handleTextChange}
    //       />
    //     </label>
    //   </div>
    //   <Handle
    //     type="source"
    //     position={Position.Right}
    //     id={`${id}-output`}
    //   />
    // </div>

    <BaseNode
      title="Text"
      width={dynamicWidth}
      height={dynamicHeight}
      // handles={[
      //     ...variables.map((v, i) => ({
      //         type: 'target',
      //         position: Position.Left,
      //         id: `${id}-${v}`,
      //         style: { top: `${(i + 1) * 30}px` },
      //     })),
      //     {
      //         type: 'source',
      //         position: Position.Right,
      //         id: `${id}-output`,
      //     },
      // ]}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input`, 
          style: { top: "50%" },
        },

        ...variables.map((v, i) => ({
          type: "target",
          position: Position.Left,
          id: `${id}-${v}`,
          style: { top: `${(i + 1) * 30}px` },
        })),

        {
          type: "source",
          position: Position.Right,
          id: `${id}-response`,
        },
      ]}
    >
      <div className="flex flex-col text-sm gap-1">
        <label className="text-gray-700 font-medium">Text:</label>
        <textarea
          className="w-full rounded-md border border-gray-300 p-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all duration-400 ease-in-out resize-none text-sm"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={4}
        />
      </div>

      {/* <label> Text:
                <textarea
                    value={currText}
                    onChange={(e) => setCurrText(e.target.value)}
                    rows={4}
                    style={{ width: '100%', resize: 'none' }}
                />
            </label> */}
    </BaseNode>
  );
};
