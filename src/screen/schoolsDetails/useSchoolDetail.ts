import { useClassesBySchool, useCreateClass, useUpdateClass, useDeleteClass } from "@/hooks/useClass";
import { useSchoolById } from "@/hooks/useSchool";
import { IClass, ICreateClass, IUpdateClass } from "@/types/class.model";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Alert } from "react-native";
import { useTranslation } from "react-i18next";

export const useSchoolDetail = () => {
  const { t } = useTranslation();
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const schoolId = id ?? "";

  const { school, isLoading: isLoadingSchool } = useSchoolById(schoolId);
  const { classes, isLoading: isLoadingClasses } = useClassesBySchool(schoolId);
  const { createClass, isLoading: isCreating } = useCreateClass();
  const { updateClass, isLoading: isUpdating } = useUpdateClass();
  const { deleteClass } = useDeleteClass();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingClass, setEditingClass] = useState<IClass | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredClasses = useMemo(() => {
    if (!searchQuery.trim()) return classes;
    const query = searchQuery.toLowerCase();
    return classes.filter((c) =>
      c.name.toLowerCase().includes(query)
    );
  }, [classes, searchQuery]);

  const handleCreate = useCallback(
    async (data: ICreateClass) => {
      await createClass({ schoolId, data });
      setModalVisible(false);
    },
    [createClass, schoolId]
  );

  const handleUpdate = useCallback(
    async (classId: string, data: IUpdateClass) => {
      await updateClass({ id: classId, data, schoolId });
      setEditingClass(null);
      setModalVisible(false);
    },
    [updateClass, schoolId]
  );

  const handleDelete = useCallback(
    (cls: IClass) => {
      Alert.alert(
        t("classes.deleteTitle"),
        t("classes.deleteMessage", { name: cls.name }),
        [
          { text: t("common.cancel"), style: "cancel" },
          {
            text: t("common.delete"),
            style: "destructive",
            onPress: () => deleteClass({ id: cls.id, schoolId }),
          },
        ]
      );
    },
    [deleteClass, schoolId, t]
  );

  const handleOpenCreate = useCallback(() => {
    setEditingClass(null);
    setModalVisible(true);
  }, []);

  const handleOpenEdit = useCallback((cls: IClass) => {
    setEditingClass(cls);
    setModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setEditingClass(null);
    setModalVisible(false);
  }, []);

  return {
    schoolName: name ?? school?.name ?? "",
    classes: filteredClasses,
    isLoading: isLoadingSchool || isLoadingClasses,
    isCreating,
    isUpdating,
    modalVisible,
    editingClass,
    searchQuery,
    setSearchQuery,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseModal,
  };
};
