import useSWR from "swr";
import {
  userService,
  type UserListQuery,
} from "../services/admin/user.service";

export function useUsersList(query: UserListQuery) {
  return useSWR(
    ["users-list", query.page, query.limit, query.keyword ?? ""],
    () => userService.getUsers(query),
    {
      keepPreviousData: true,
      revalidateOnFocus: false,
    },
  );
}

export function useUserDetail(userId: number | null) {
  return useSWR(
    userId !== null ? ["user-detail", userId] : null,
    ([, id]) => userService.getUserById(id),
    {
      revalidateOnFocus: false,
    },
  );
}
