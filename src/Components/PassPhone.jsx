import { Smartphone } from "lucide-react";

export default function PassPhone({ playerName, onReady }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center text-center">
      <div className="mb-6 rounded-3xl border border-purple-500/20 bg-purple-500/10 p-6">
        <Smartphone size={55} className="text-purple-400" />
      </div>

      <h2 className="text-2xl font-bold">Pass the Phone</h2>

      <p className="mt-3 text-zinc-400">Give the device to</p>

      <h3 className="mt-2 text-3xl font-bold text-purple-400">{playerName}</h3>

      <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-500">
        Make sure nobody else can see the screen. Only this player should view
        their secret role.
      </p>

      <button
        onClick={onReady}
        className="mt-8 w-full rounded-xl bg-purple-600 px-6 py-4 font-semibold transition hover:bg-purple-500"
      >
        I'm Ready
      </button>
    </div>
  );
}
