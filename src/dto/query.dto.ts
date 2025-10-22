import { Transform, Type } from "class-transformer";
import { IsBoolean, IsInt, IsOptional, IsString, Length } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class QueryStringsDto {
  @ApiProperty({
    description: 'Filter for palindrome strings',
    required: false,
    type: Boolean,
    example: true
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean()
  is_palindrome?: boolean;

  @ApiProperty({
    description: 'Minimum length of the string',
    required: false,
    type: Number,
    minimum: 0,
    example: 5
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  min_length?: number;

  @ApiProperty({
    description: 'Maximum length of the string',
    required: false,
    type: Number,
    minimum: 0,
    example: 10
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  max_length?: number;

  @ApiProperty({
    description: 'Number of words in the string',
    required: false,
    type: Number,
    minimum: 1,
    example: 2
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  word_count?: number;

  @ApiProperty({
    description: 'Single character that must be present in the string',
    required: false,
    type: String,
    minLength: 1,
    maxLength: 1,
    example: 'a'
  })
  @IsOptional()
  @IsString()
  @Length(1, 1)
  contains_character?: string;
}

