import { useSchools as useSchoolsQuery, useCreateSchool, useUpdateSchool, useDeleteSchool } from "@/hooks/useSchool";
import { ICreateSchool, ISchool, IUpdateSchool } from "@/types/school.model";
import { useCallback, useMemo, useState } from "react";
import { Alert } from "react-native";
import { useTranslation } from "react-i18next";
import { useRouter } from "expo-router";

export const useSchools = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { schools, isLoading } = useSchoolsQuery();
  const { createSchool, isLoading: isCreating } = useCreateSchool();
  const { updateSchool, isLoading: isUpdating } = useUpdateSchool();
  const { deleteSchool } = useDeleteSchool();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingSchool, setEditingSchool] = useState<ISchool | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSchools = useMemo(() => {
    if (!searchQuery.trim()) return schools;
    const query = searchQuery.toLowerCase();
    return schools.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.address.toLowerCase().includes(query)
    );
  }, [schools, searchQuery]);

  const handleCreate = useCallback(
    async (data: ICreateSchool) => {
      await createSchool(data);
      setModalVisible(false);
    },
    [createSchool]
  );

  const handleUpdate = useCallback(
    async (id: string, data: IUpdateSchool) => {
      await updateSchool({ id, data });
      setEditingSchool(null);
      setModalVisible(false);
    },
    [updateSchool]
  );

  const handleDelete = useCallback(
    (school: ISchool) => {
      Alert.alert(
        t("schools.deleteTitle"),
        t("schools.deleteMessage", { name: school.name }),
        [
          { text: t("common.cancel"), style: "cancel" },
          {
            text: t("common.delete"),
            style: "destructive",
            onPress: () => deleteSchool(school.id),
          },
        ]
      );
    },
    [deleteSchool, t]
  );

  const handleOpenCreate = useCallback(() => {
    setEditingSchool(null);
    setModalVisible(true);
  }, []);

  const handleOpenEdit = useCallback((school: ISchool) => {
    setEditingSchool(school);
    setModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setEditingSchool(null);
    setModalVisible(false);
  }, []);

  const handleNavigateToDetail = useCallback(
    (school: ISchool) => {
      router.push({
        pathname: "/(schools)/school-details",
        params: { id: school.id, name: school.name },
      });
    },
    [router]
  );

  return {
    schools: filteredSchools,
    isLoading,
    isCreating,
    isUpdating,
    modalVisible,
    editingSchool,
    searchQuery,
    setSearchQuery,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseModal,
    handleNavigateToDetail,
  };
};
