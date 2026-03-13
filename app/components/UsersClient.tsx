"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function UsersClient() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  async function loadUsers() {
    const res = await fetch("/api/users");
    setUsers(await res.json());
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (editingId === null) {
      await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
    } else {
      await fetch("/api/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, name, email }),
      });
    }
    setName("");
    setEmail("");
    setEditingId(null);
    loadUsers();
  }

  async function remove(id: number) {
    await fetch("/api/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    loadUsers();
  }

  function edit(user: User) {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <main className="max-w-xl mx-auto mt-10 p-6">
      {/* Form */}
      <div className="bg-white border rounded-xl shadow p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">
          {editingId ? "✏️ Edit User" : "➕ Add User"}
        </h2>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
            required
          />
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
            required
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600"
            >
              {editingId ? "Update" : "Add User"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setName(""); setEmail(""); }}
                className="bg-gray-300 px-4 py-2 rounded text-sm hover:bg-gray-400"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* User List */}
      <div className="bg-white border rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">👥 User List</h2>
        <ul className="flex flex-col gap-2">
          {users.map((u) => (
            <li key={u.id} className="flex justify-between items-center border rounded px-3 py-2 text-sm">
              <span>{u.name} <span className="text-gray-400">({u.email})</span></span>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedUser(u)}
                  className="bg-orange-500 text-white px-3 py-1 rounded text-xs hover:bg-orange-600"
                >
                  Post
                </button>
                <button
                  onClick={() => edit(u)}
                  className="bg-yellow-400 px-3 py-1 rounded text-xs hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => remove(u.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Post Dialog */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 w-80">
            <h2 className="text-xl font-bold mb-4">📋 User Detail</h2>
            <p className="text-sm mb-2"><span className="font-bold">ID:</span> {selectedUser.id}</p>
            <p className="text-sm mb-2"><span className="font-bold">Name:</span> {selectedUser.name}</p>
            <p className="text-sm mb-4"><span className="font-bold">Email:</span> {selectedUser.email}</p>
            <button
              onClick={() => setSelectedUser(null)}
              className="bg-gray-300 px-4 py-2 rounded text-sm hover:bg-gray-400 w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
