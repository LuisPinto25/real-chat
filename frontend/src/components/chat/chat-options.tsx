import { Trash2 } from 'lucide-react';
import {
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from '../ui/dropdown-menu';
import { useChat } from '@/contexts/chat-context';

interface ChatOptionsProp {
  messageId: string;
}

export const ChatOptions = ({ messageId }: ChatOptionsProp) => {
  const { deleteMessage } = useChat();

  return (
    <DropdownMenuContent align="end" className="w-auto min-w-36">
      <DropdownMenuGroup>
        <DropdownMenuItem
          variant="destructive"
          onClick={() => deleteMessage(messageId)}
        >
          <Trash2 />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  );
};
