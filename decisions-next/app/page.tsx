import DecisionsSketch from "./components/DecisionsSketch";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black">
      <DecisionsSketch />
      <div className="mt-4 text-zinc-500 text-sm">
        <p>Controls: Arrow keys to move | W/S/A/D to rotate | Z/X to zoom</p>
      </div>
    </main>
  );
}
