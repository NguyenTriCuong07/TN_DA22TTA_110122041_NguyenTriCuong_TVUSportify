import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export const bookingStatuses = ["pending", "approved", "rejected", "cancelled"] as const;
export type BookingStatus = (typeof bookingStatuses)[number];
export const paymentStatuses = ["unpaid", "pending", "paid", "failed"] as const;
export type PaymentStatus = (typeof paymentStatuses)[number];

@Schema({ timestamps: true })
export class Booking {
    @Prop({ type: Types.ObjectId, ref: "Facility", required: true })
    facilityId: Types.ObjectId;

    @Prop({ required: true })
    requesterName: string;

    @Prop({ required: true })
    purpose: string;

    @Prop()
    courtName?: string;

    @Prop()
    requestType?: string;

    @Prop()
    phone?: string;

    @Prop()
    email?: string;

    @Prop()
    paymentMethod?: string;

    @Prop({ required: true, enum: paymentStatuses, default: "unpaid" })
    paymentStatus: PaymentStatus;

    @Prop()
    paymentCode?: string;

    @Prop()
    paymentAmount?: number;

    @Prop()
    paidAmount?: number;

    @Prop()
    paidAt?: Date;

    @Prop()
    paymentTransactionId?: string;

    @Prop()
    paymentNote?: string;

    @Prop()
    promoCode?: string;

    @Prop({ required: true })
    startTime: Date;

    @Prop({ required: true })
    endTime: Date;

    @Prop({ required: true, enum: bookingStatuses, default: "pending" })
    status: BookingStatus;

    @Prop()
    notes?: string;

    @Prop({ type: Types.ObjectId, ref: "User" })
    createdBy?: Types.ObjectId;

    @Prop({ type: Types.ObjectId, ref: "Booking" })
    pairedBookingId?: Types.ObjectId;

    @Prop({ type: Types.ObjectId, ref: "Facility" })
    originalFacilityId?: Types.ObjectId;

    @Prop()
    pairedAt?: Date;

    @Prop({ type: Types.ObjectId, ref: "User" })
    pairedBy?: Types.ObjectId;
}

export type BookingDocument = Booking & Document;
export const BookingSchema = SchemaFactory.createForClass(Booking);
