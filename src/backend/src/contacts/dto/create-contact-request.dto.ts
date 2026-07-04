import { Type } from "class-transformer";
import {
    ArrayMaxSize,
    IsArray,
    IsBoolean,
    IsEmail,
    IsIn,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    Max,
    MaxLength,
    Min,
    ValidateNested,
} from "class-validator";

class ContactAttachmentDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    type?: string;

    @IsInt()
    @Min(0)
    @Max(1572864)
    @IsOptional()
    size?: number;

    @IsString()
    @MaxLength(2100000)
    @IsOptional()
    dataUrl?: string;
}

export class CreateContactRequestDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    fullName: string;

    @IsString()
    @IsOptional()
    @MaxLength(80)
    createdBy?: string;

    @IsString()
    @IsOptional()
    @MaxLength(120)
    createdByUsername?: string;

    @IsString()
    @IsOptional()
    @MaxLength(40)
    identityCode?: string;

    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    phone: string;

    @IsString()
    @IsOptional()
    @MaxLength(120)
    unit?: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(160)
    subject: string;

    @IsString()
    @IsIn([
        "Đặt sân",
        "Hủy lịch đặt",
        "Phản ánh thiết bị",
        "Báo sự cố cơ sở vật chất",
        "Hỗ trợ thanh toán",
        "Góp ý dịch vụ",
        "Khác",
    ])
    requestType: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(3000)
    detail: string;

    @IsArray()
    @ArrayMaxSize(3)
    @ValidateNested({ each: true })
    @Type(() => ContactAttachmentDto)
    @IsOptional()
    attachments?: ContactAttachmentDto[];

    @IsBoolean()
    acceptedTerms: boolean;
}
