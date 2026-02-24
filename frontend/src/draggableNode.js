// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className="cursor-grab px-4 py-2 rounded-lg bg-sky-600 text-white flex items-center justify-center flex-col hover:bg-sky-700 shadow-md transition-all duration-400 ease-in-out"
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
      >
          <span className="text-sm font-medium text-white">{label}</span>
      </div>
    );
  };
  