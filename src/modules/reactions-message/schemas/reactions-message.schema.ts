import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { Message } from "src/modules/messages/schemas/message.schema";
import { Reaction } from "src/modules/reactions/schemas/reaction.schema";
import { User } from "src/modules/users/schemas/user.schema";

export type ReactionMessageDocument = HydratedDocument<ReactionsMessage>;

@Schema({ collection: 'reactions-message', timestamps: true })
export class ReactionsMessage {
    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'User' })
    user!: User;

    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'Message' })
    message!: Message;

    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'Reaction' })
    reaction!: Reaction;
}

export const ReactionMessageSchema = SchemaFactory.createForClass(ReactionsMessage);

// Unique user react for a message
ReactionMessageSchema.index(
    { user: 1, message: 1 },
    { unique: true }
)