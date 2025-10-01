"use client";

export default function AlertButton() {
  return (
    <button
      className="mt-8 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      onClick={() => alert("You clicked the button!")}
    >
      Click Me for an Alert
    </button>
  );
}