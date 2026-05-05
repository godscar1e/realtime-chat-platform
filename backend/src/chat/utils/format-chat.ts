export function formatChat(chat: any, currentUserId: number) {
  const lastMessage = chat.messages?.[0] || null;

  const myMember = chat.members.find((m: any) => m.userId === currentUserId);

  const lastReadAt = myMember?.lastReadAt;

  const hasUnread =
    lastMessage &&
    (!lastReadAt || new Date(lastMessage.createdAt) > new Date(lastReadAt));

  return {
    id: chat.id,
    isGroup: chat.isGroup,
    title: chat.title,
    members: chat.members,
    lastMessage,
    hasUnread,
  };
}
