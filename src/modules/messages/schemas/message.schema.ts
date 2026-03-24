import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { Conversation } from "src/modules/conversations/schemas/conversation.schema";
import { User } from "src/modules/users/schemas/user.schema";

export type MessageDocument = HydratedDocument<Message>;

@Schema({ collection: 'messages', timestamps: true })
export class Message {
    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'User' })
    sender!: User;

    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'Conversation' })
    conversation!: Conversation;

    @Prop({required:true})
    contentType!: string;

    @Prop({required:true})
    content!:string;

    @Prop()
    attachments?: string[];
}

export const MessageSchema = SchemaFactory.createForClass(Message);
