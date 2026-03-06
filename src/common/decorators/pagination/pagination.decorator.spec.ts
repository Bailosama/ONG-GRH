import { Pagination } from 'src/common/dto/pagination.dto';
import { ExecutionContext } from '@nestjs/common';

// We will test the decorator by calling the factory function directly
describe('Pagination decorator', () => {
  it('returns default PaginationDto on invalid query', () => {
    const ctx = {
      switchToHttp: () => ({
        getRequest: () => ({ query: { page: 'abc', limit: '-5' } }),
        getResponse: () => ({}),
        getNext: () => ({}),
      }),
    } as unknown as ExecutionContext;

    // The decorator returns a function when called; simulate invocation
    const result = (Pagination as any)(null, ctx);
    expect(result.page).toBeDefined();
    expect(result.limit).toBeDefined();
    expect(result.page).toBe(1);
    expect(result.limit).toBeGreaterThan(0);
  });
});
