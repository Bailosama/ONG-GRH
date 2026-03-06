import { Type } from 'class-transformer';
import { IsInt, Min, Max, IsOptional, IsString, IsIn } from 'class-validator';

export const MAX_LIMIT = 100;

export class PaginationDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_LIMIT)
  limit: number = 10;
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  sortBy?: string;

  @IsIn(['asc', 'desc'])
  sortOrder: 'asc' | 'desc' = 'desc';

  get skip(): number {
    const p =
      Number.isFinite(Number(this.page)) && this.page > 0 ? this.page : 1;
    const l =
      Number.isFinite(Number(this.limit)) && this.limit > 0
        ? Math.min(this.limit, MAX_LIMIT)
        : 10;
    return (p - 1) * l;
  }

  get take(): number {
    return Math.min(this.limit || 10, MAX_LIMIT);
  }
}
