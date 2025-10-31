import React, { useState } from 'react';

export default function TriggerSandbox() {
  const [triggered, setTriggered] = useState(false);

  return (
    <div className="space-y-4">
      <div className="font-semibold text-[#5c4db0]">Trigger Sandbox</div>
      <p>Learn how sensory overload or triggering content affects the brain. Toggle the simulation below to experience and understand it safely.</p>
      <button
        onClick={() => setTriggered((v) => !v)}
        className={`px-4 py-2 rounded font-semibold transition ${triggered ? 'bg-red-200 text-red-800' : 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] hover:text-[#5c4db0]'}`}
      >
        {triggered ? 'Turn Off Simulation' : 'Turn On Simulation'}
      </button>
      <div className="min-h-[60px]">
        {triggered ? (
          <div className="animate-pulse bg-red-100 border border-red-300 rounded p-4 text-red-700 text-lg font-bold text-center">
            <span className="animate-bounce" role="img" aria-label="Lightning bolt icon: simulating sensory overload">⚡</span> Flashing text, loud words, and rapid color changes! <span className="animate-bounce" role="img" aria-label="Lightning bolt icon: simulating sensory overload">⚡</span>
            <div className="mt-2 text-sm text-red-800">This simulates how overwhelming or triggering content can feel.</div>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-300 rounded p-4 text-green-700 text-center">
            Calm mode. No triggering content is shown.
          </div>
        )}
      </div>
      <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
        <div className="font-semibold text-blue-700 mb-1">What’s happening in your brain?</div>
        <div className="text-gray-800 text-sm">When exposed to overwhelming or triggering content, your brain’s alarm system (the amygdala) can activate, making it hard to think or feel safe. This is a normal response.</div>
      </div>
      <div className="bg-yellow-50 border-l-4 border-yellow-300 p-3 rounded">
        <div className="font-semibold text-yellow-700 mb-1">Grounding Tip:</div>
        <div className="text-gray-800 text-sm">Try the 5-4-3-2-1 technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you taste. This can help bring you back to the present.</div>
      </div>
    </div>
  );
} 