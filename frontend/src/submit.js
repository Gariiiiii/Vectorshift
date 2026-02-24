// submit.js
import { toast } from 'react-toastify';
import { useReactFlow } from 'reactflow';

export const SubmitButton = () => {
    const { getNodes, getEdges } = useReactFlow();

    const handleSubmit = async () => {
        const nodes = getNodes();
        const edges = getEdges();

        try {
            const res = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            const result = await res.json();
            toast.success(`Nodes: ${result.num_nodes}, Edges: ${result.num_edges}, Is DAG: ${result.is_dag ? 'Yes' : 'No'}`);
        } catch (err) {
            toast.error('Submission failed!');
            console.error(err);
        }
  };


    return (
        <div className="flex items-center justify-center mt-4" >
            <button
                onClick={handleSubmit}
                type="submit"
                className="px-4 py-2 bg-sky-600 text-white border border-white border-dashed rounded-sm shadow hover:bg-sky-700 transition-all duration-400 ease-in-out cursor-pointer">
                Submit
            </button>
        </div>
    );
}
