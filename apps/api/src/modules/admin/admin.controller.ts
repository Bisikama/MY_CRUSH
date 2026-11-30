import type { Response } from 'express';
import { Controller, Get, Req, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { ApiEndpoint } from '../../common/api-endpoint';
import { Roles, type AuthRequest } from '../auth/auth-guard';

export const adminAccessResponseSchema = z.object({
  ok: z.literal(true),
  role: z.literal('ADMIN'),
  playerId: z.string().uuid(),
  nickname: z.string(),
  email: z.string().nullable(),
});

@Controller('admin')
@ApiTags('Admin')
export class AdminController {
  @Roles('ADMIN')
  @ApiEndpoint({
    summary: 'Xác minh phiên Quản trị viên (ADMIN)',
    auth: true,
    response: adminAccessResponseSchema,
    errors: [403],
  })
  @Get('access')
  access(@Req() request: AuthRequest, @Res({ passthrough: true }) response: Response) {
    response.setHeader('Cache-Control', 'no-store');
    const principal = request.principal!;
    return {
      ok: true as const,
      role: 'ADMIN' as const,
      playerId: principal.playerId,
      nickname: principal.nickname,
      email: principal.email,
    };
  }
}
