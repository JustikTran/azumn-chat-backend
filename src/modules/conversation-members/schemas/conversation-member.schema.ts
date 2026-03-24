import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { Conversation } from "src/modules/conversations/schemas/conversation.schema";
import { Message } from "src/modules/messages/schemas/message.schema";
import { User } from "src/modules/users/schemas/user.schema";

export type ConversationMemberDocument = HydratedDocument<ConversationMember>;

@Schema({ collection: 'conversation-members', timestamps: true })
export class ConversationMember {
    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'Conversation' })
    conversation!: Conversation;

    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'Users' })
    user!: User;

    @Prop({ required: true })
    role!: string;

    @Prop({ required: true })
    joinAt!: Date;

    @Prop({type:mongoose.Types.ObjectId, ref: 'Message'})
    lastSeenMessage?: Message;
}

export const ConversationMemberSchema = SchemaFactory.createForClass(ConversationMember);
