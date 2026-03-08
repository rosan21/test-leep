import { runQuery } from "@/core/database/query";
import { CacheService } from "@/core/cache/cache.service";
import { logger } from "@/core/logger/logger.service";
import { selectUserRolesByUserIdQuery } from "@/shared/queries/user-authorization.query";

const USER_ROLE_CACHE_TTL_SECONDS = 3600;

/**
 * Resolve user roles using cache-first strategy, then DB fallback.
 */
export async function getUserRoles(userId: string): Promise<string[]> {
  const cacheKey = `auth:user_roles:${userId}`;

  try {
    const cachedRoles = await CacheService.get<string[]>(cacheKey);
    if (Array.isArray(cachedRoles) && cachedRoles.length > 0) {
      return cachedRoles;
    }

    const rows = await runQuery(selectUserRolesByUserIdQuery, [userId], {
      operation: "get_user_roles",
      userId,
    });

    const normalizedRoles: string[] = (rows || [])
      .map((row: any) => {
        const roleValue = row?.role_key || row?.role_name || null;
        if (!roleValue || typeof roleValue !== "string") {
          return null;
        }
        return roleValue.trim().toLowerCase();
      })
      .filter((role: string | null): role is string => Boolean(role));

    const uniqueRoles: string[] = [...new Set<string>(normalizedRoles)];

    if (uniqueRoles.length > 0) {
      await CacheService.set(cacheKey, uniqueRoles, { ttl: USER_ROLE_CACHE_TTL_SECONDS });
    }

    return uniqueRoles;
  } catch (error) {
    logger.error("Failed to resolve user roles", { userId, error });
    return [];
  }
}
