import { motion } from 'framer-motion';
import { Handle } from 'reactflow';

export default function BaseNode({
  title,
  width = 220,
  height = 'auto',
  handles = [],
  children,
}) {
  return (
    <motion.div
      className="bg-white border border-gray-300 shadow-lg rounded-xl p-4 text-sm"
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
      style={{ width, height, position: 'relative' }}
    >
      {handles.map((h, index) => (
        <Handle
          key={index}
          type={h.type}
          position={h.position}
          id={h.id}
          style={{ background: '#333', ...h.style }}
        />
      ))}

      <div className="text-lg font-semibold text-gray-800 mb-2">
        {title}
      </div>

      <div className="space-y-2">{children}</div>
    </motion.div>
  );
}