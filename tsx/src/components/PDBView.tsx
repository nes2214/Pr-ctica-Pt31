import { useState } from 'react';

export default function App() {
  const [protid, setProtid] = useState<string>(""); 
  const [visible, setVisible] = useState<boolean>(false);

  const urlPDB = `https://www.ncbi.nlm.nih.gov/Structure/icn3d/?mmdbid=${protid}&closepopup=1&showcommand=1&shownote=0&mobilemenu=1&showtitle=1`;
  
  const handleLoad3D = () => {
    setVisible(true);
  }

  return (
    <main className="container mx-auto mt-10 px-4">
      {/* Título */}
      <h2 className="text-center text-3xl font-semibold mb-8">
        PDB Viewer. Estructures de proteïnes 3D.
      </h2>

      {/* Input y botón */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
        <label htmlFor="name" className="text-lg font-medium">
          Introdueix el nom de la proteïna:
        </label>
        <input
          id="name"
          type="text"
          placeholder="4N7N"
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
          value={protid}
          onChange={(e) => setProtid(e.target.value)}
        />
        <button
          onClick={handleLoad3D}
          className="bg-blue-600 text-white font-medium px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Load 3D Protein
        </button>
      </div>

      {/* Iframe 3D */}
      {visible && (
        <div className="w-full mt-6">
          <iframe
            src={urlPDB}
            className="w-full aspect-video rounded-md border border-gray-200 shadow-md"
            style={{ height: '600px' }}
          ></iframe>
        </div>
      )}
    </main>
  );
}
