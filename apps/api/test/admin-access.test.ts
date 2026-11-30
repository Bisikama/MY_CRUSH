import 'reflect-metadata';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import type { AddressInfo } from 'node:net';
import { AppModule } from '../src/app.module';
import { HttpErrorFilter } from '../src/common/http-error.filter';
import { AuthSessions } from '../src/modules/auth/auth-session.service';
import { PlatformStore } from '../src/modules/persistence/store';
import { PrismaService } from '../src/modules/persistence/prisma.service';
import { MemoryStore } from './memory.store';

describe('Admin access endpoint (@Roles("ADMIN"))', () => {
  let app: INestApplication;
  let origin: string;
  const database = { $queryRaw: vi.fn().mockResolvedValue([{ '?column?': 1 }]) };

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PlatformStore)
      .useValue(new MemoryStore())
      .overrideProvider(PrismaService)
      .useValue(database)
      .compile();
    app = module.createNestApplication({ logger: false });
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new HttpErrorFilter());
    await app.listen(0, '127.0.0.1');
    origin = `http://127.0.0.1:${(app.getHttpServer().address() as AddressInfo).port}`;
  });

  afterAll(async () => {
    app?.getHttpServer().closeAllConnections();
    await app?.close();
  });

  it('rejects anonymous (401), guest (403) and PLAYER account (403), and permits ADMIN (200)', async () => {
    const sessions = app.get(AuthSessions);
    const playerUuid = '10000000-0000-4000-8000-000000000010';
    const adminUuid = '10000000-0000-4000-8000-000000000099';

    const resolveSpy = vi.spyOn(sessions, 'resolve').mockImplementation(async (cookie) => {
      if (cookie === 'guest-cookie') {
        return {
          sessionId: 'sess-guest',
          playerId: playerUuid,
          nickname: 'GuestUser',
          accountId: null,
          email: null,
          role: null,
          validUntil: Date.now() + 60_000,
        };
      }
      if (cookie === 'player-cookie') {
        return {
          sessionId: 'sess-player',
          playerId: playerUuid,
          nickname: 'PlayerUser',
          accountId: 'acc-player',
          email: 'player@example.test',
          role: 'PLAYER',
          validUntil: Date.now() + 60_000,
        };
      }
      if (cookie === 'admin-cookie') {
        return {
          sessionId: 'sess-admin',
          playerId: adminUuid,
          nickname: 'AdminBoss',
          accountId: 'acc-admin',
          email: 'admin@example.test',
          role: 'ADMIN',
          validUntil: Date.now() + 60_000,
        };
      }
      return null;
    });

    try {
      const anonRes = await fetch(`${origin}/api/admin/access`);
      expect(anonRes.status).toBe(401);

      const guestRes = await fetch(`${origin}/api/admin/access`, {
        headers: { Cookie: 'dq_session=guest-cookie' },
      });
      expect(guestRes.status).toBe(403);

      const playerRes = await fetch(`${origin}/api/admin/access`, {
        headers: { Cookie: 'dq_session=player-cookie' },
      });
      expect(playerRes.status).toBe(403);

      const adminRes = await fetch(`${origin}/api/admin/access`, {
        headers: { Cookie: 'dq_session=admin-cookie' },
      });
      expect(adminRes.status).toBe(200);
      expect(adminRes.headers.get('cache-control')).toBe('no-store');
      expect(await adminRes.json()).toEqual({
        ok: true,
        role: 'ADMIN',
        playerId: adminUuid,
        nickname: 'AdminBoss',
        email: 'admin@example.test',
      });
    } finally {
      resolveSpy.mockRestore();
    }
  });
});
