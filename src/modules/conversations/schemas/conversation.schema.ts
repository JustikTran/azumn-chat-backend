import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { Message } from '../../messages/schemas/message.schema';

export type ConversationDocument = HydratedDocument<Conversation>;

@Schema({ collection: 'conversation', timestamps: true })
export class Conversation {
    @Prop({ required: true })
    name!: string;

    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'Message' })
    lastMessage!: Message;

    @Prop({ required: true })
    type!: string;

    @Prop({ required: true })
    avatarUrl!: string;

    @Prop({ required: true })
    streakCount!: number;

    @Prop({ required: true })
    lastStreakDate!: Date;

    @Prop()
    streakUpdateAt!: Date;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);