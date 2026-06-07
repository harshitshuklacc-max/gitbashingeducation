"use client";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";

type Notification = { id: string; title: string; message: string; link?: string; isRead: boolean; createdAt: string };

export function AdminNotifications() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  async function load() {
    const res = await fetch("/api/notifications");
    const data = await res.json();
    setUnread(data.unread);
    setNotifications(data.notifications);
  }

  useEffect(() => { load(); const i = setInterval(load, 10000); return () => clearInterval(i); }, []);

  async function markAllRead() {
    await fetch("/api/notifications", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ markAllRead: true }) });
    load();
  }

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-800">
        <Bell className="text-blue-700 dark:text-blue-300" />
        {unread > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{unread}</span>}
      </button>
      {open && (
        <div className="absolute right-0 top-12 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-blue-100 dark:border-blue-800 z-50">
          <div className="p-3 border-b flex justify-between items-center"><span className="font-semibold text-sm">Notifications</span>{unread > 0 && <button onClick={markAllRead} className="text-xs text-blue-600">Mark all read</button>}</div>
          <div className="max-h-64 overflow-y-auto">
            {notifications.length ? notifications.map((n) => (
              <a key={n.id} href={n.link || "#"} className={`block p-3 border-b text-sm hover:bg-blue-50 dark:hover:bg-slate-800 ${!n.isRead ? "bg-blue-50/50" : ""}`}>
                <div className="font-semibold text-blue-900 dark:text-white">{n.title}</div>
                <div className="text-slate-500 text-xs mt-1">{n.message}</div>
              </a>
            )) : <p className="p-4 text-sm text-slate-500 text-center">No notifications</p>}
          </div>
        </div>
      )}
    </div>
  );
}
