import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { PaginationDto, MAX_LIMIT } from './pagination.dto';

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder: 'asc' | 'desc';
}

export const Pagination = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): PaginationDto => {
    const request = ctx.switchToHttp().getRequest();
    const query = request.query;

    const raw = {
      page: query.page,
      limit: query.limit,
      search: typeof query.search === 'string' ? query.search : undefined,
      sortBy: typeof query.sortBy === 'string' ? query.sortBy : undefined,
      sortOrder: query.sortOrder === 'asc' ? 'asc' : 'desc',
    };

    const dto = plainToInstance(PaginationDto, raw, {
      enableImplicitConversion: true,
    });
    const errors = validateSync(dto, { skipMissingProperties: true });

    if (errors.length > 0) {
      // if validation fails, return a safe default instance
      return new PaginationDto();
    }

    dto.limit = Math.min(dto.limit || 10, MAX_LIMIT);
    dto.page = dto.page || 1;

    return dto;
  },
);
