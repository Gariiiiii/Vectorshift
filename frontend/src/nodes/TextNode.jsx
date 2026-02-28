import { useState, useEffect, useMemo, useRef } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const TextNode = ({ id, data }) => {
    const [text, setText] = useState(data?.text || '{{input}}');
    const textareaRef = useRef(null);

    const variables = useMemo(() => {
        const regex = /{{\s*([a-zA-Z_$][\w$]*)\s*}}/g;
        const found = new Set();
        let match;

        while ((match = regex.exec(text)) !== null) {
            found.add(match[1]); 
        }
        return Array.from(found);
    }, [text]);

    useEffect(() => {
        if (!textareaRef.current) return;

        textareaRef.current.style.height = "auto";
        textareaRef.current.style.height =
            textareaRef.current.scrollHeight + "px";
    }, [text]);

    const baseWidth = 220;
    const baseHeight = 140;

    const dynamicWidth = Math.min(baseWidth + text.length * 0.15, 420);
    const dynamicHeight = Math.min(baseHeight + text.length * 0.25, 320);

    const handles = [
        ...variables.map((v, i) => ({
            type: 'target',
            position: Position.Left,
            id: `${id}-${v}`,
            style: {
                top: `${(i + 1) * (dynamicHeight / (variables.length + 1))}px`
            }
        })),
        {
            type: 'source',
            position: Position.Right,
            id: `${id}-output`
        }
    ];

    return (
        <BaseNode
            title="Text"
            width={dynamicWidth}
            height={dynamicHeight}
            handles={handles}
        >
            <div className="flex flex-col gap-1 text-sm">
                <label className="text-gray-700 font-medium">
                    Text:
                </label>

                <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full rounded-md border border-gray-300 p-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400 resize-none transition-all duration-200"
                    placeholder="Type text with {{variables}}"
                />
            </div>
        </BaseNode>
    );
};