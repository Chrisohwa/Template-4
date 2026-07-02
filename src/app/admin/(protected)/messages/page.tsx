"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import AdminPagination from "../../_components/AdminPagination";
import ConfirmModal from "../../_components/ConfirmModal";

type Message = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

type MessagesResponse = {
  messages: Message[];
  total: number;
  page: number;
  pages: number;
  unread: number;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-NG", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function MessagesPage() {
  const qc = useQueryClient();

  const [page, setPage]         = useState(1);
  const [search, setSearch]     = useState("");
  const [filter, setFilter]     = useState<"all" | "unread" | "read">("all");
  const [selected, setSelected] = useState<Message | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const queryKey = ["admin-messages", page, search, filter];

  const { data, isLoading } = useQuery<MessagesResponse>({
    queryKey,
    queryFn: () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
        search,
        filter,
      });
      return fetch(`/api/admin/contacts?${params}`).then((r) => r.json());
    },
  });

  const markReadMutation = useMutation({
    mutationFn: (id: number) =>
      fetch(`/api/admin/contacts/${id}`, { method: "PATCH" }).then((r) => r.json()),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-messages"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) =>
      fetch(`/api/admin/contacts/${id}`, { method: "DELETE" }).then((r) => r.json()),
    onSuccess: () => {
      setDeleteId(null);
      if (selected?.id === deleteId) setSelected(null);
      qc.invalidateQueries({ queryKey: ["admin-messages"] });
    },
  });

  const handleOpen = (msg: Message) => {
    setSelected(msg);
    if (!msg.is_read) markReadMutation.mutate(msg.id);
  };

  const messages: Message[] = data?.messages ?? [];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Messages</h2>
          {data?.unread ? (
            <p className="text-sm text-primary font-semibold mt-0.5">
              {data.unread} unread
            </p>
          ) : (
            <p className="text-sm text-gray-400 mt-0.5">All caught up</p>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search name, email, subject…"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#004B93]/30"
        />
        <div className="flex gap-2">
          {(["all", "unread", "read"] as const).map((f) => (
            <button
              key={f}
              onClick={() => { setFilter(f); setPage(1); }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-colors ${
                filter === f
                  ? "bg-[#004B93] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* Message list */}
        <div className="lg:col-span-2 space-y-2">
          {isLoading ? (
            <div className="text-sm text-gray-400 py-8 text-center">Loading…</div>
          ) : messages.length === 0 ? (
            <div className="text-sm text-gray-400 py-8 text-center">No messages found</div>
          ) : (
            messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => handleOpen(msg)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selected?.id === msg.id
                    ? "border-[#004B93] bg-blue-50"
                    : msg.is_read
                    ? "border-gray-100 bg-white hover:border-gray-200"
                    : "border-blue-200 bg-blue-50/60 hover:border-blue-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className={`text-sm font-semibold truncate ${msg.is_read ? "text-gray-700" : "text-gray-900"}`}>
                    {msg.name}
                    {!msg.is_read && (
                      <span className="ml-2 inline-block w-2 h-2 rounded-full bg-primary align-middle" />
                    )}
                  </span>
                  <span className="text-[10px] text-gray-400 shrink-0">
                    {formatDate(msg.created_at)}
                  </span>
                </div>
                {msg.subject && (
                  <p className="text-xs font-medium text-gray-600 truncate mb-0.5">{msg.subject}</p>
                )}
                <p className="text-xs text-gray-500 truncate">{msg.message}</p>
              </button>
            ))
          )}

          {data && data.pages > 1 && (
            <div className="pt-2">
              <AdminPagination page={page} totalPages={data.pages} onPageChange={setPage} />
            </div>
          )}
        </div>

        {/* Message detail */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
              {/* Subject / header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">
                    {selected.subject || "(No subject)"}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">{formatDate(selected.created_at)}</p>
                </div>
                <button
                  onClick={() => setDeleteId(selected.id)}
                  className="px-3 py-1.5 bg-red-50 text-red-600 text-xs font-semibold rounded-lg hover:bg-red-100 transition-colors shrink-0"
                >
                  Delete
                </button>
              </div>

              {/* Sender info */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-[#004B93] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {selected.name[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{selected.name}</p>
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-xs text-primary hover:underline"
                    >
                      {selected.email}
                    </a>
                  </div>
                </div>
                {selected.phone && (
                  <p className="text-xs text-gray-500 pl-11">
                    Phone:{" "}
                    <a href={`tel:${selected.phone}`} className="font-medium text-gray-700 hover:text-primary">
                      {selected.phone}
                    </a>
                  </p>
                )}
              </div>

              {/* Message body */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Message</p>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 rounded-xl p-4">
                  {selected.message}
                </p>
              </div>

              {/* Reply button */}
              <a
                href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject || "Your message")}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#004B93] text-white text-sm font-semibold rounded-lg hover:bg-[#003a73] transition-colors"
              >
                Reply via Email
              </a>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-10 flex flex-col items-center justify-center text-center min-h-[300px]">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4 text-2xl">
                ✉️
              </div>
              <p className="text-sm text-gray-500">Select a message to read it</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteId !== null}
        title="Delete Message"
        message="Are you sure you want to permanently delete this message?"
        confirmLabel="Delete"
        loading={deleteMutation.isPending}
        onConfirm={() => deleteId !== null && deleteMutation.mutate(deleteId)}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
