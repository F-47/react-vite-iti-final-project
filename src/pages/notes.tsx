import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addNote,
  deleteNote,
  changePriority,
  type Priority,
} from "../store/notesSlice";
import type { RootState } from "../store";

export default function Notes() {
  const dispatch = useDispatch();
  const notes = useSelector((state: RootState) => state.notes.notes);

  const [input, setInput] = useState("");
  const [priority, setPriority] = useState<Priority>("Normal");

  const priorities: Priority[] = ["Important", "Normal", "Delayed"];
  const priorityColors: Record<Priority, string> = {
    Important: "bg-red-100 text-red-700",
    Normal: "bg-yellow-100 text-yellow-700",
    Delayed: "bg-green-100 text-green-700",
  };

  const handleAdd = () => {
    if (!input.trim()) return;
    dispatch(addNote({ text: input, priority }));
    setInput("");
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4">Notes</h1>
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Add a new note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {priorities.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold disabled:bg-gray-400 cursor-pointer disabled:cursor-default"
          disabled={!input}
        >
          Add Note
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {priorities.map((p) => (
          <div key={p} className="border border-gray-300 bg-white p-5 rounded">
            <h2 className={`text-lg font-semibold mb-3 capitalize`}>{p}</h2>
            <ul className="space-y-3">
              {notes.filter((n) => n.priority === p).length === 0 && (
                <li className="text-gray-400 italic">No notes</li>
              )}
              {notes
                .filter((n) => n.priority === p)
                .map((note) => (
                  <li
                    key={note.id}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 border border-gray-300 rounded-lg hover:shadow-md transition bg-white"
                  >
                    <div className="flex items-center gap-2 mb-2 sm:mb-0">
                      <span
                        className={`px-2 py-1 rounded text-sm font-semibold ${
                          priorityColors[note.priority]
                        }`}
                      >
                        {note.priority}
                      </span>
                      <span className="text-gray-800">{note.text}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={note.priority}
                        onChange={(e) =>
                          dispatch(
                            changePriority({
                              id: note.id,
                              priority: e.target.value as Priority,
                            })
                          )
                        }
                        className="border border-gray-300 rounded px-2 py-1 text-sm"
                      >
                        {priorities.map((pr) => (
                          <option key={pr} value={pr}>
                            {pr}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => dispatch(deleteNote(note.id))}
                        className="text-red-600 hover:text-red-800 font-bold text-lg"
                      >
                        &times;
                      </button>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
