/**
 * Groups conversation objects into time categories:
 * - Today
 * - Yesterday
 * - Previous 7 Days
 * - Previous 30 Days
 * - Older
 */

export function groupConversationsByDate(conversations) {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const yesterdayStart = todayStart - 86400000;
  const sevenDaysAgo = todayStart - (6 * 86400000);
  const thirtyDaysAgo = todayStart - (29 * 86400000);

  const groups = {
    today: [],
    yesterday: [],
    previous7Days: [],
    previous30Days: [],
    older: [],
  };

  conversations.forEach((conv) => {
    const updatedAt = new Date(conv.updatedAt || conv.createdAt).getTime();

    if (updatedAt >= todayStart) {
      groups.today.push(conv);
    } else if (updatedAt >= yesterdayStart) {
      groups.yesterday.push(conv);
    } else if (updatedAt >= sevenDaysAgo) {
      groups.previous7Days.push(conv);
    } else if (updatedAt >= thirtyDaysAgo) {
      groups.previous30Days.push(conv);
    } else {
      groups.older.push(conv);
    }
  });

  return groups;
}

export function formatTimestamp(dateInput) {
  if (!dateInput) return '';
  const date = new Date(dateInput);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
