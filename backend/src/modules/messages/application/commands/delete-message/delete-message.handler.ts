import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  ForbiddenException,
  Inject,
  NotFoundException,
} from '@nestjs/common';
import {
  IMessageRepository,
  MESSAGE_REPOSITORY_TOKEN,
} from '../../../domain/repositories/message.repository.interface';
import { DeleteMessageCommand } from './delete-message.command';

@CommandHandler(DeleteMessageCommand)
export class DeleteMessageHandler implements ICommandHandler<DeleteMessageCommand> {
  constructor(
    @Inject(MESSAGE_REPOSITORY_TOKEN)
    private readonly messageRepository: IMessageRepository,
  ) {}

  async execute(command: DeleteMessageCommand): Promise<void> {
    const { messageId, userId, chatId } = command;

    const message = await this.messageRepository.findById(messageId);
    if (!message || message.chatId !== chatId) {
      throw new NotFoundException('Mensaje no encontrado');
    }

    if (message.senderId !== userId) {
      throw new ForbiddenException(
        'No tienes permiso para eliminar este mensaje',
      );
    }

    await this.messageRepository.delete(messageId);
  }
}
