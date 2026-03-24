import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { User } from "src/modules/users/schemas/user.schema";

export type AccountAuthDocument = HydratedDocument<AccountsAuth>;

@Schema({ collection: 'accounts-auth', timestamps: true })
export class AccountsAuth {
    @Prop({ required: true, type: mongoose.Types.ObjectId, ref: 'User' })
    user!: User;

    @Prop()
    password?: string;

    @Prop({ required: true })
    provider!: string;

    @Prop({ required: true })
    providerId!: string;

    @Prop()
    refreshToken?: string;
}

export const AccountsAuthSchema = SchemaFactory.createForClass(AccountsAuth);

// Unique account auth
AccountsAuthSchema.index(
    { provider: 1, user: 1 },
    { unique: true }
)