
import { motion } from 'framer-motion';
import { Handle } from 'reactflow';

const variantStyles = {
  input: "border-emerald-400 bg-emerald-50",
  process: "border-sky-400 bg-sky-50",
  output: "border-violet-400 bg-violet-50",
  utility: "border-amber-400 bg-amber-50"
};

export default function BaseNode({
  title,
  variant = "process",
  width = 220,
  handles = [],
  children,
}) {
  return (
    <motion.div
      className={`rounded-2xl shadow-md border-2 p-4 text-sm font-medium transition-all duration-200 hover:shadow-lg ${variantStyles[variant]}`}
      initial={{ scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      style={{ width, position: "relative" }}
    >
      {handles.map((handle, index) => (
        <Handle
          key={index}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{ background: "#374151", width: 10, height: 10, ...handle.style }}
        />
      ))}

      <div className="text-base font-semibold text-gray-800 mb-2">
        {title}
      </div>

      {children}
    </motion.div>
  );
}