import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    console.log("CurrentUser decorator - request.user c'dans le decorator current-user", request.user);

    return request.user;
  },
);
