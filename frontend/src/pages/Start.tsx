// import { useState } from "react";
// import { createUserProfile } from "../api/level1";

// type Props = {
//   onCreated: (userId: number) => void;
// };

// export default function Start({ onCreated }: Props) {
//   const [age, setAge] = useState("");
//   const [lifeExpectancy, setLifeExpectancy] = useState("80");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const submit = async () => {
//     setError("");
//     const ageNum = Number(age);
//     const lifeNum = Number(lifeExpectancy);

//     if (!ageNum || ageNum <= 0) {
//       setError("Please enter a valid age.");
//       return;
//     }

//     if (!lifeNum || lifeNum <= ageNum) {
//       setError("Life expectancy must be greater than age.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const user = await createUserProfile(ageNum, lifeNum);
//       onCreated(user.id);
//     } catch (e: unknown) {
//       setError(e instanceof Error ? e.message : "Failed to create profile.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto p-6 space-y-4">
//       <h1 className="text-xl font-semibold">Your life context</h1>

//       <div className="space-y-2">
//         <label className="block text-sm">Your age</label>
//         <input
//           type="number"
//           value={age}
//           onChange={(e) => setAge(e.target.value)}
//           className="w-full border rounded px-3 py-2"
//           placeholder="e.g. 40"
//         />
//       </div>

//       <div className="space-y-2">
//         <label className="block text-sm">Life expectancy</label>
//         <input
//           type="number"
//           value={lifeExpectancy}
//           onChange={(e) => setLifeExpectancy(e.target.value)}
//           className="w-full border rounded px-3 py-2"
//           placeholder="e.g. 80"
//         />
//       </div>

//       {error && <p className="text-red-600 text-sm">{error}</p>}

//       <button
//         onClick={submit}
//         disabled={loading}
//         className="w-full bg-black text-white py-2 rounded disabled:opacity-50"
//       >
//         {loading ? "Saving..." : "Continue"}
//       </button>
//     </div>
//   );
// }








import { useState } from "react";
import { createUserProfile } from "../api/level1";

type Props = {
  onCreated: (userId: number) => void;
};

export default function Start({ onCreated }: Props) {
  const [age, setAge] = useState("");
  const [lifeExpectancy, setLifeExpectancy] = useState("80");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    const ageNum = Number(age);
    const lifeNum = Number(lifeExpectancy);

    if (!ageNum || ageNum <= 0) {
      setError("Enter a valid age.");
      return;
    }

    if (!lifeNum || lifeNum <= ageNum) {
      setError("Life expectancy must be greater than your age.");
      return;
    }

    setLoading(true);
    try {
      const user = await createUserProfile(ageNum, lifeNum);
      onCreated(user.id);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to create profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8">
      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Define your life context
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          These two numbers define the timeline everything else must fit into.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="block text-xs uppercase tracking-wide text-zinc-400">
            Current age
          </label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="40"
            className="
              w-full rounded-lg px-4 py-3
              bg-zinc-900 border border-zinc-700
              text-zinc-100 placeholder-zinc-500
              focus:outline-none focus:ring-2 focus:ring-emerald-500/50
            "
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs uppercase tracking-wide text-zinc-400">
            Life expectancy
          </label>
          <input
            type="number"
            value={lifeExpectancy}
            onChange={(e) => setLifeExpectancy(e.target.value)}
            placeholder="80"
            className="
              w-full rounded-lg px-4 py-3
              bg-zinc-900 border border-zinc-700
              text-zinc-100 placeholder-zinc-500
              focus:outline-none focus:ring-2 focus:ring-emerald-500/50
            "
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="text-sm text-red-400 border border-red-400/30 rounded-lg px-4 py-3 bg-red-500/5">
          {error}
        </div>
      )}

      {/* Action */}
      <button
        onClick={submit}
        disabled={loading}
        className="
          w-full py-3 rounded-lg font-medium tracking-wide
          bg-emerald-500 text-zinc-900
          hover:bg-emerald-400
          disabled:opacity-50 disabled:cursor-not-allowed
          transition
        "
      >
        {loading ? "Saving context…" : "Continue"}
      </button>

      {/* Subtle hint */}
      <p className="text-xs text-zinc-500 text-center">
        You can adjust these assumptions later.
      </p>
    </div>
  );
}
