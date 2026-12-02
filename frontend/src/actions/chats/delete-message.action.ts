import { chatApi } from '@/api/chat-api';
import type { Message } from '@/types';

export const deleteMessageAction = async (
  chatId: string,
  messageId: string,
): Promise<void> => {
  try {
    await chatApi.delete<Message>(`/chats/${chatId}/messages/${messageId}`);
  } catch (error) {
    console.error(error);
    throw error;
  }
};
