import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';

function App() {
  return (
    <div className="flex h-dvh flex-col">
      <PipelineToolbar />
      <PipelineUI />
    </div>
  );
}

export default App;
