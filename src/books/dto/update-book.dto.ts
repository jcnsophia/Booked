import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class UpdateBookDto {
  @IsString()
  @IsOptional()
  @MaxLength(200)
  title?: string;

  @IsString()
  @IsOptional()
  @MaxLength(32)
  isbn?: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  totalCopies?: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  availableCopies?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  authorId?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  categoryId?: number;
}