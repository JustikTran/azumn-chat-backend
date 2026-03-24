import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true, collection: 'users' })
export class User {
    @Prop({ required: true })
    username!: string;

    @Prop({ required: true, unique: true })
    name!: string;

    @Prop({ required: true, unique: true })
    email!: string;

    @Prop({ required: true })
    gender!: string;

    @Prop({ required: true })
    avatar_url!: string;

    @Prop({ required: true })
    banner_url!: string;

    @Prop({ required: true })
    status!: string;

    @Prop({ required: true })
    is_verified!: boolean;

    @Prop({ required: true })
    is_deleted!: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);