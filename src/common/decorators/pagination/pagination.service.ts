import { PaginationDto, MAX_LIMIT } from './pagination.dto';
import { PaginatedResponse } from './pagination.response';

export class PaginationService {
  static createPaginatedResponse<T>(
    data: T[],
    total: number,
    pagination: PaginationDto,
  ): PaginatedResponse<T> {
    const limit = Math.min(pagination.limit || 10, MAX_LIMIT);
    const totalPages = Math.ceil(total / limit);

    return {
      data,
      total,
      page: pagination.page,
      limit,
      totalPages,
      hasNext: pagination.page < totalPages,
      hasPrev: pagination.page > 1,
    };
  }

  static createPrismaQuery(
    pagination: PaginationDto,
    allowedSortFields: string[] = [],
    searchWhere?: any,
  ) {
    const query: any = {
      skip: pagination.skip,
      take: pagination.take,
    };

    if (searchWhere) {
      query.where = searchWhere;
    }

    if (pagination.sortBy && allowedSortFields.includes(pagination.sortBy)) {
      query.orderBy = {
        [pagination.sortBy]: pagination.sortOrder,
      };
    }

    return query;
  }

  static createSearchWhere(search?: string, fields: string[] = []) {
    if (!search || !fields || fields.length === 0) return undefined;

    return {
      OR: fields.map((f) => ({
        [f]: { contains: search, mode: 'insensitive' },
      })),
    };
  }
}
