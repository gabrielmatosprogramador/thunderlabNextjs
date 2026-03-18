import Image from "next/image";

export default function Home() {
  return (
    <div className="container mx-auto p-10">
      <div className="grid grid-cols-6 gap-6">
        <div className="flex col-span-1 bg-indigo-400"></div>
          <div className="flex items-center justify-center col-span-4 gap-4 bg-amber-700">
            <h1>Página inicial</h1>
          </div>
        <div className="flex col-span-1 bg-indigo-400"></div>
      </div>
    </div>
  );
}
