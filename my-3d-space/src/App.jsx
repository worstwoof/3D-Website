import { useState } from 'react';
import Scene from './components/Scene';
import MemoryModal from './components/MemoryModal';
import AddMemoryModal from './components/AddMemoryModal';
import { MemoryProvider } from './context/MemoryContext';
import { memoriesData as initialMemories } from './data'; // Rename for clarity
import './App.css';

function AppContent() {
  const [memories, setMemories] = useState(initialMemories);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [focusTarget, setFocusTarget] = useState([0, 0, 0]);
  const [cameraCenter, setCameraCenter] = useState([0, 0, 0]);
  const [isManualMove, setIsManualMove] = useState(false);
  const [nextCameraCenter, setNextCameraCenter] = useState([0, 0, 0]);
  // New state to control if the camera should look at the main central island
  const [lookAtCenter, setLookAtCenter] = useState(false);

  const handleCardClick = (memory, crystalPosition, islandPosition) => {
    setIsManualMove(false);
    setNextCameraCenter(islandPosition); 
    setFocusTarget(crystalPosition);
    setSelectedMemory(memory);
    setIsModalOpen(true);
    setLookAtCenter(false); // Always look at the crystal when a card is clicked
  };

  const handleIslandClick = (position) => {
    setIsManualMove(false);
    // If clicking the currently centered island, and it's not the main one, go back to overview.
    if (JSON.stringify(position) === JSON.stringify(cameraCenter) && JSON.stringify(position) !== JSON.stringify([0,0,0])) {
      setCameraCenter([0, 0, 0]);
      setFocusTarget([0, 0, 0]);
      setLookAtCenter(false); // When going to overview, look at [0,0,0] itself
    } else {
      // If it's a new island, focus on it.
      setCameraCenter(position);
      setFocusTarget(position);
      setLookAtCenter(false); // Look at the clicked island
    }
  };

  const handleCloseModal = () => {
    setIsManualMove(false);
    setIsModalOpen(false);
    setCameraCenter(nextCameraCenter);
    setFocusTarget(nextCameraCenter); 
    setTimeout(() => setSelectedMemory(null), 300);
    setLookAtCenter(false); // When modal closes, look at the island center
  };

  const handleAddMemory = (newMemoryData) => {
    const newMemory = {
      id: memories.length + 1, // Simple ID generation
      date: new Date().toISOString().split('T')[0],
      tags: [], // Tags can be added later
      image: `https://picsum.photos/seed/${Math.random()}/800/600`, // Placeholder image
      ...newMemoryData,
    };
    setMemories([...memories, newMemory]);
    setIsAddModalOpen(false); // Close the modal after adding
  };

  return (
    <div className="w-full h-screen relative overflow-hidden">

      {/* Title Overlay */}
      <div className="absolute top-0 left-0 right-0 z-10 p-8 pointer-events-none">
        <div className="text-center">
          <h1
            className="text-4xl md:text-5xl font-bold font-title"
            style={{ color: 'var(--text-primary)', textShadow: '1px 1px 3px rgba(0,0,0,0.1)' }}
          >
            Memory Isles
          </h1>
          <p
            className="mt-2 text-sm md:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            A tranquil space for your digital memories.
          </p>
        </div>
      </div>

      {/* Add Memory Button */}
      <button
        onClick={() => setIsAddModalOpen(true)}
        className="absolute bottom-8 right-8 z-20 w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-4xl font-light hover:opacity-100 transition-all"
        style={{
            background: 'var(--accent-color)',
            color: 'var(--text-primary)',
            opacity: 0.8,
        }}
        aria-label="Add Memory"
      >
        +
      </button>

      {/* 3D Scene */}
      <Scene 
        memories={memories} 
        onCardClick={handleCardClick} 
        onIslandClick={handleIslandClick} 
        focusTarget={focusTarget} 
        cameraCenter={cameraCenter}
        isManualMove={isManualMove}
        setIsManualMove={setIsManualMove}
        lookAtCenter={lookAtCenter}
      />

      {/* Modals */}
      <MemoryModal
        memory={selectedMemory}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
      
      <AddMemoryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddMemory={handleAddMemory}
      />

    </div>
  );
}

function App() {
  return (
    <MemoryProvider>
      <AppContent />
    </MemoryProvider>
  );
}

export default App;
