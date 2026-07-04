import { Type } from "class-transformer";
import { IsEnum, IsNumber, IsOptional, IsString, MaxLength, Min } from "class-validator";
import { paymentStatuses, PaymentStatus } from "../booking.schema";

export class UpdateBookingPaymentDto {
    @IsEnum(paymentStatuses)
    paymentStatus: PaymentStatus;

    @Type(() => Number)
    @IsNumber()
    @Min(0)
    @IsOptional()
    paidAmount?: number;

    @IsString()
    @MaxLength(120)
    @IsOptional()
    paymentTransactionId?: string;

    @IsString()
    @MaxLength(500)
    @IsOptional()
    paymentNote?: string;
}
