

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useState } from "react";
// import Start from "./pages/Start";
// import Level1 from "./pages/Level1";

// function App() {
//   const [userId, setUserId] = useState<number | null>(null);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-zinc-800 text-zinc-100">
//       {/* Top brand bar */}
//       <header className="border-b border-zinc-700/50">
//         <div className="max-w-5xl mx-auto px-6 py-4 flex items-center">
//           <span className="text-lg font-semibold tracking-wide">
//             Rez<span className="text-emerald-400">Teche</span>
//           </span>
//           <span className="ml-3 text-xs text-zinc-400">
//             Life Time Allocation
//           </span>
//         </div>
//       </header>

//       {/* Main content */}
//       <main className="max-w-5xl mx-auto px-6 py-12">
//         <div className="bg-zinc-900/60 backdrop-blur rounded-2xl shadow-xl border border-zinc-700/50 p-8">
//           {!userId && <Start onCreated={setUserId} />}
//           {userId && <Level1 userId={userId} />}
//         </div>
//       </main>

//       {/* Footer */}
//       <footer className="text-center text-xs text-zinc-500 py-6">
//         © {new Date().getFullYear()} RezTeche · Engineering-Driven Insight
//       </footer>
//     </div>
//   );
// }

// export default App;






import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Start from "./pages/Start";
import Level1 from "./pages/Level1";
import Maintenance from "./pages/Maintenance";

import LifeBar from "./components/LifeBar";
import type { Level1Result } from "./api/level1";

function App() {
  const [userId, setUserId] = useState<number | null>(null);

  // ✅ GLOBAL GRAPH STATE
  const [lifeResult, setLifeResult] = useState<Level1Result | null>(null);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 to-zinc-800 text-zinc-100">
        {/* Top brand bar */}
        <header className="border-b border-zinc-700/50">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center">
            <span className="text-lg font-semibold tracking-wide">
              Rez<span className="text-emerald-400">Teche</span>
            </span>
            <span className="ml-3 text-xs text-zinc-400">
              Life Time Allocation
            </span>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-5xl mx-auto px-6 py-12">
          <div className="bg-zinc-900/60 backdrop-blur rounded-2xl shadow-xl border border-zinc-700/50 p-8 space-y-8">
            {/* ✅ GLOBAL GRAPH (single source of truth) */}
            {lifeResult && (
              <div className="space-y-2">
                <LifeBar
                  sleep={lifeResult.sleep_years}
                  work={lifeResult.work_years}
                  commute={lifeResult.commute_years}
                  routine={lifeResult.routine_years}
                  free={lifeResult.free_years}
                />
                <p className="text-xs text-zinc-500">
                  Live graph updates as you change inputs.
                </p>
              </div>
            )}

            <Routes>
              {/* Start */}
              <Route
                path="/"
                element={
                  !userId ? (
                    <Start onCreated={setUserId} />
                  ) : (
                    <Navigate to="/level1" replace />
                  )
                }
              />

              {/* Category 1 */}
              <Route
                path="/level1"
                element={
                  userId ? (
                    <Level1
                      userId={userId}
                      onResultChange={setLifeResult}
                      hasResult={!!lifeResult}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                }
              />

              {/* Category 2 */}
              <Route
                path="/maintenance"
                element={
                  userId ? (
                    <Maintenance />
                  ) : (
                    <Navigate to="/" replace />
                  )
                }
              />
            </Routes>
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center text-xs text-zinc-500 py-6">
          © {new Date().getFullYear()} RezTeche · Engineering-Driven Insight
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
