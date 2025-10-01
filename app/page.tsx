import AlertButton from "./components/AlertButton";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold">Welcome to our User Directory</h1>
      <AlertButton />
    </main>
  );
}
