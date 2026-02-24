import { DraggableNode } from "./draggableNode";
import { motion } from "framer-motion";

const nodeConfigs = [
  { type: "customInput", label: "Input" },
  { type: "llm", label: "LLM" },
  { type: "customOutput", label: "Output" },
  { type: "text", label: "Text" },
  { type: "image", label: "Image" },
  { type: "math", label: "Math" },
  { type: "api", label: "API" },
  { type: "filter", label: "Filter" },
  { type: "delay", label: "Delay" },
  { type: "json", label: "JSON" },
];

export const PipelineToolbar = () => {
  return (
    <div className="p-3">
      <div className="mt-5 flex flex-wrap gap-4">
        {nodeConfigs.map((node, index) => (
          <motion.div
            key={node.type}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.15 }}
          >
            <DraggableNode type={node.type} label={node.label} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
