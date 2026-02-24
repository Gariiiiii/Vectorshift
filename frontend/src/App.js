import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { ReactFlowProvider } from 'reactflow';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className='h-screen bg-gradient-to-br from-violet-50 to-sky-100 p-6'>
      <ReactFlowProvider>
        <PipelineToolbar />
        <PipelineUI />
        <SubmitButton />
      </ReactFlowProvider>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
