import { IsMongoId } from "class-validator";

export class PairMatchingBookingsDto {
    @IsMongoId()
    firstBookingId: string;

    @IsMongoId()
    secondBookingId: string;

    @IsMongoId()
    destinationFacilityId: string;
}
