import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ContactStatus = "new" | "processing" | "responded" | "completed";

@Schema({ _id: false })
export class ContactAttachment {
    @Prop({ required: true })
    name: string;

    @Prop()
    type?: string;

    @Prop()
    size?: number;

    @Prop()
    dataUrl?: string;
}

export const ContactAttachmentSchema = SchemaFactory.createForClass(ContactAttachment);

@Schema({ timestamps: true })
export class ContactRequest {
    @Prop({ required: true, unique: true })
    requestCode: string;

    @Prop({ required: true })
    fullName: string;

    @Prop()
    createdBy?: string;

    @Prop()
    createdByUsername?: string;

    @Prop()
    identityCode?: string;

    @Prop({ required: true })
    email: string;

    @Prop({ required: true })
    phone: string;

    @Prop()
    unit?: string;

    @Prop({ required: true })
    subject: string;

    @Prop({ required: true })
    requestType: string;

    @Prop({ required: true })
    detail: string;

    @Prop({ type: [ContactAttachmentSchema], default: [] })
    attachments: ContactAttachment[];

    @Prop({ required: true, default: true })
    acceptedTerms: boolean;

    @Prop({ required: true, default: "new" })
    status: ContactStatus;

    @Prop()
    response?: string;

    @Prop()
    handledBy?: string;

    @Prop({ default: false })
    confirmationEmailSent: boolean;

    createdAt?: Date;

    updatedAt?: Date;
}

export type ContactRequestDocument = ContactRequest & Document;
export const ContactRequestSchema = SchemaFactory.createForClass(ContactRequest);
