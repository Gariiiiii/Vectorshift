
import { toast } from 'react-toastify';
import { useReactFlow } from 'reactflow';
import { motion } from 'framer-motion';
import { useState } from 'react';

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const nodes = getNodes();
    const edges = getEdges();

    setLoading(true);

    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      const result = await res.json();

      toast.success(
        `Nodes: ${result.num_nodes} • Edges: ${result.num_edges} • DAG: ${result.is_dag ? 'Yes' : 'No'}`
      );

    } catch (err) {
      toast.error('Submission failed!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center mt-6">
      <motion.button
        onClick={handleSubmit}
        disabled={loading}
        className={`
          relative overflow-hidden
          px-6 py-3 rounded-xl
          text-white font-semibold
          bg-gradient-to-r from-sky-500 to-violet-500
          shadow-lg
          transition-all duration-500 ease-in-out
          ${loading ? "opacity-70 cursor-not-allowed" : "hover:shadow-xl"}
        `}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Processing...
          </span>
        ) : (
          "Submit Pipeline "
        )}
      </motion.button>
    </div>
  );
};