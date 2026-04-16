import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { classService } from "../config/container.di";
import { QUERY_KEYS } from "../constants/query-keys";
import { IClass, ICreateClass, IUpdateClass } from "../types/class.model";

export const useClassesBySchool = (schoolId: string) => {
  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.CLASSES, schoolId],
    queryFn: () => classService.getBySchoolId(schoolId),
    enabled: !!schoolId,
  });

  return { classes: data ?? [], isLoading };
};

export const useCreateClass = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (variables: { schoolId: string; data: ICreateClass }) =>
      classService.create(variables.schoolId, variables.data),
    onSuccess: (newClass, variables) => {
      queryClient.setQueryData<IClass[]>(
        [QUERY_KEYS.CLASSES, variables.schoolId],
        (old) => (newClass && old ? [newClass, ...old] : old ?? [])
      );
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SCHOOLS] });
    },
  });

  return { createClass: mutateAsync, isLoading: isPending };
};

export const useUpdateClass = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (variables: { id: string; data: IUpdateClass; schoolId: string }) =>
      classService.update(variables.id, variables.data),
    onSuccess: (updated, variables) => {
      queryClient.setQueryData<IClass[]>(
        [QUERY_KEYS.CLASSES, variables.schoolId],
        (old) => old?.map((c) => (c.id === updated?.id ? updated! : c)) ?? []
      );
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SCHOOLS] });
    },
  });

  return { updateClass: mutateAsync, isLoading: isPending };
};

export const useDeleteClass = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (variables: { id: string; schoolId: string }) =>
      classService.delete(variables.id),
    onSuccess: (_, variables) => {
      queryClient.setQueryData<IClass[]>(
        [QUERY_KEYS.CLASSES, variables.schoolId],
        (old) => old?.filter((c) => c.id !== variables.id) ?? []
      );
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SCHOOLS] });
    },
  });

  return { deleteClass: mutateAsync, isLoading: isPending };
};
