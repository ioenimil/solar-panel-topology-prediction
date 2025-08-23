import FlowCanvas from "@/components/FlowCanvas";
import ControlPanel from "@/components/ControlPanel";
import ErrorBoundary from "@/components/ErrorBoundary";
import "./App.css";

function App() {
  return (
    <div className="h-screen w-full bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col overflow-hidden">
      {/* Header */}
      {/* <div className="flex-shrink-0 border-b border-slate-200/60 bg-white/80 backdrop-blur-sm">
        <div className="px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-lg flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Solar Panel Topology Predictor</h1>
              <p className="text-sm text-slate-600">AI-powered optimization for solar panel connections</p>
            </div>
          </div>
        </div>
      </div> */}

      <div className="flex flex-1 overflow-hidden">
        {/* Control Panel */}
        <aside className="w-96 flex-shrink-0 border-r border-slate-200/60 bg-white/60 backdrop-blur-sm overflow-hidden">
          <div className="h-full overflow-y-auto p-4">
            <ControlPanel />
          </div>
        </aside>

        {/* Main Canvas */}
        <main className="flex-1 overflow-hidden">
          <div className="h-full w-full">
            <ErrorBoundary>
              <FlowCanvas />
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
