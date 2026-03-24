import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ReactionDocument = HydratedDocument<Reaction>;

@Schema({ collection: 'reactions', timestamps: true })
export class Reaction {
    @Prop({ required: true })
    name!: string;

    @Prop({ required: true })
    mediaUrl!: string;
}

export const ReactionSchema = SchemaFactory.createForClass(Reaction);
