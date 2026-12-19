import { MessageType } from '../../enums/MessagesType';

export interface IMessage {
  id: number;
  text: string;
  type: MessageType;
}
