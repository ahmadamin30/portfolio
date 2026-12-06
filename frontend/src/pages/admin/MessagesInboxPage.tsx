import React, { useState, useEffect, useMemo } from 'react';
import {
  Mail,
  MailOpen,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Clock,
  Inbox,
} from 'lucide-react';
import api from '../../services/api';

interface ContactMessage {
  id: number;
  senderName: string;
  senderEmail: string;
  subject?: string | null;
  messageBody: string;
  isRead: boolean;
  createdAt: string;
}

export const MessagesInboxPage: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const notify = (type: 'success' | 'error', message: string): void => {
    setNotification({ type, message });
    window.setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 4000);
  };

  const fetchMessages = async (): Promise<void> => {
    try {
      setLoading(true);
      const res = await api.get('/messages');
      const list = Array.isArray(res.data?.data) ? (res.data.data as ContactMessage[]) : [];
      setMessages(list);
      if (list.length > 0 && selectedId === null) {
        setSelectedId(list[0].id);
      }
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to load messages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchMessages();
  }, []);

  const handleToggleRead = async (msg: ContactMessage, targetState?: boolean): Promise<void> => {
    const nextIsRead = targetState !== undefined ? targetState : !msg.isRead;
    if (msg.isRead === nextIsRead) return;

    try {
      setBusyId(msg.id);
      await api.patch(`/messages/${msg.id}/read`, { isRead: nextIsRead });
      setMessages((prev) =>
        prev.map((item) => (item.id === msg.id ? { ...item, isRead: nextIsRead } : item))
      );
      notify('success', nextIsRead ? 'Marked as read.' : 'Marked as unread.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to update message status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSelectMessage = (msg: ContactMessage): void => {
    setSelectedId(msg.id);
    if (!msg.isRead) {
      void handleToggleRead(msg, true);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!window.confirm('Permanently delete this message?')) return;
    try {
      setBusyId(id);
      await api.delete(`/messages/${id}`);
      setMessages((prev) => {
        const next = prev.filter((m) => m.id !== id);
        if (selectedId === id) {
          setSelectedId(next[0]?.id ?? null);
        }
        return next;
      });
      notify('success', 'Message deleted.');
    } catch (err: unknown) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete message.');
    } finally {
      setBusyId(null);
    }
  };

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.isRead).length,
    [messages]
  );

  const filteredMessages = useMemo(() => {
    if (filter === 'unread') return messages.filter((m) => !m.isRead);
    if (filter === 'read') return messages.filter((m) => m.isRead);
    return messages;
  }, [messages, filter]);

  const activeMessage = useMemo(
    () =>
      filteredMessages.find((m) => m.id === selectedId) ??
      filteredMessages[0] ??
      null,
    [filteredMessages, selectedId]
  );

  return (
    <div className="space-y-6 pb-16">
      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-1 bg-[#111114] border border-white/[0.08] rounded-xl p-1 text-xs self-start">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              filter === 'all' ? 'bg-white/[0.1] text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            All ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              filter === 'unread' ? 'bg-white/[0.1] text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('read')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              filter === 'read' ? 'bg-white/[0.1] text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Read ({messages.length - unreadCount})
          </button>
        </div>

        <button
          type="button"
          onClick={() => void fetchMessages()}
          className="px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] text-xs font-medium text-zinc-300 transition-colors self-start sm:self-auto cursor-pointer"
        >
          Refresh Inbox
        </button>
      </div>

      {/* Notification */}
      {notification && (
        <div
          className={`flex items-center gap-3 p-4 rounded-xl border text-sm ${
            notification.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/25 text-rose-300'
          }`}
        >
          {notification.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {loading ? (
        <div className="p-16 flex flex-col items-center gap-3 bg-[#111114] border border-white/[0.08] rounded-2xl">
          <Loader2 className="w-6 h-6 text-zinc-400 animate-spin" />
          <p className="text-xs font-mono text-zinc-500">Loading inbox...</p>
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="p-16 text-center bg-[#111114] border border-white/[0.08] rounded-2xl space-y-2">
          <Inbox className="w-8 h-8 text-zinc-600 mx-auto" />
          <p className="text-sm font-medium text-zinc-300">No messages in this view</p>
          <p className="text-xs text-zinc-500">
            Inquiries submitted from the public Contact form appear here immediately.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Message List */}
          <div className="lg:col-span-5 bg-[#111114] border border-white/[0.08] rounded-2xl divide-y divide-white/[0.06] overflow-hidden max-h-[68vh] overflow-y-auto">
            {filteredMessages.map((msg) => {
              const isSelected = activeMessage?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => handleSelectMessage(msg)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {!msg.isRead && (
                        <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                      )}
                      <span
                        className={`text-sm truncate ${
                          msg.isRead ? 'text-zinc-300 font-normal' : 'text-white font-semibold'
                        }`}
                      >
                        {msg.senderName}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 truncate mt-1">
                    {msg.subject || 'Project Inquiry'}
                  </p>
                  <p className="text-xs text-zinc-500 line-clamp-1 mt-1">{msg.messageBody}</p>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          {activeMessage && (
            <div className="lg:col-span-7 bg-[#111114] border border-white/[0.08] rounded-2xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-white truncate">
                      {activeMessage.subject || 'Project Inquiry'}
                    </h2>
                    {!activeMessage.isRead && (
                      <span className="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 text-[10px] font-mono">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-300">{activeMessage.senderName}</p>
                  <a
                    href={`mailto:${activeMessage.senderEmail}`}
                    className="font-mono text-xs text-sky-400 hover:underline inline-block"
                  >
                    {activeMessage.senderEmail}
                  </a>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 pt-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(activeMessage.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={busyId === activeMessage.id}
                    onClick={() => void handleToggleRead(activeMessage)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs text-zinc-300 transition-colors cursor-pointer"
                  >
                    {activeMessage.isRead ? (
                      <>
                        <Mail className="w-3.5 h-3.5" />
                        <span>Mark Unread</span>
                      </>
                    ) : (
                      <>
                        <MailOpen className="w-3.5 h-3.5" />
                        <span>Mark Read</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={busyId === activeMessage.id}
                    onClick={() => void handleDelete(activeMessage.id)}
                    className="p-2 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 border border-white/[0.08] transition-colors cursor-pointer"
                    title="Delete message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.06]">
                <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap">
                  {activeMessage.messageBody}
                </p>
              </div>

              <div className="flex items-center justify-end">
                <a
                  href={`mailto:${activeMessage.senderEmail}?subject=${encodeURIComponent(
                    `Re: ${activeMessage.subject || 'Your inquiry to ADVAX'}`
                  )}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-[#09090b] text-xs font-semibold transition-colors"
                >
                  <span>Reply via Email</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MessagesInboxPage;
