export const formatMessage = (message: any) => ({
  id: message.id,
  text: message.text,
  chatId: message.chatId,
  imageUrl: message.imageUrl,
  audioUrl: message.audioUrl,
  type: message.type,
  user: {
    id: message.user.id,
    name: message.user.name,
    avatarUrl: message.user.avatarUrl,
  },
  reactions: message.reactions || [],
  createdAt: message.createdAt,
});
