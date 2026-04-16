import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { schoolService } from "../config/container.di";
import { QUERY_KEYS } from "../constants/query-keys";
import { ICreateSchool, ISchool, IUpdateSchool } from "../types/school.model";

export const useSchools = () => {
  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.SCHOOLS],
    queryFn: () => schoolService.getAll(),
  });

  return { schools: data ?? [], isLoading };
};

export const useSchoolById = (id: string) => {
  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.SCHOOLS, id],
    queryFn: () => schoolService.getById(id),
    enabled: !!id,
  });

  return { school: data ?? null, isLoading };
};

export const useCreateSchool = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data: ICreateSchool) => schoolService.create(data),
    onSuccess: (newSchool) => {
      queryClient.setQueryData<ISchool[]>(
        [QUERY_KEYS.SCHOOLS],
        (old) => (newSchool && old ? [newSchool, ...old] : old ?? [])
      );
    },
  });

  return { createSchool: mutateAsync, isLoading: isPending };
};

export const useUpdateSchool = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (variables: { id: string; data: IUpdateSchool }) =>
      schoolService.update(variables.id, variables.data),
    onSuccess: (updated) => {
      queryClient.setQueryData<ISchool[]>(
        [QUERY_KEYS.SCHOOLS],
        (old) => old?.map((s) => (s.id === updated?.id ? updated! : s)) ?? []
      );
      if (updated) {
        queryClient.setQueryData([QUERY_KEYS.SCHOOLS, updated.id], updated);
      }
    },
  });

  return { updateSchool: mutateAsync, isLoading: isPending };
};

export const useDeleteSchool = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (id: string) => schoolService.delete(id),
    onSuccess: (_, id) => {
      queryClient.setQueryData<ISchool[]>(
        [QUERY_KEYS.SCHOOLS],
        (old) => old?.filter((s) => s.id !== id) ?? []
      );
    },
  });

  return { deleteSchool: mutateAsync, isLoading: isPending };
};
