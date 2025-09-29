import { TaskProvider } from "./context/TaskContext";
import Header from "./components/Header";
import Board from "./components/Board";

export default function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-linear-to-r from-cyan-500 to-blue-500 p-4 md:p-8">
        <Header />
        <main className="mt-6">
          <Board />
        </main>
      </div>
    </TaskProvider>
  );
}
