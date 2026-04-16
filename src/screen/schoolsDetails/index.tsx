import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/spinner";
import { Fab, FabIcon } from "@/components/ui/fab";
import { Icon, AddIcon, ArrowLeftIcon, SearchIcon, CloseCircleIcon } from "@/components/ui/icon";
import { Input, InputField, InputSlot, InputIcon } from "@/components/ui/input";
import { Pressable } from "@/components/ui/pressable";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ClassFormModal } from "./components/ClassFormModal";
import { ClassItem } from "./components/ClassItem";
import { useSchoolDetail } from "./useSchoolDetail";

export function SchoolsDetailsView() {
  const { t } = useTranslation();
  const router = useRouter();
  const {
    schoolName,
    classes,
    isLoading,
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
  } = useSchoolDetail();

  return (
    <SafeAreaView className="flex-1 bg-background-0">
      <View className="flex-row items-center px-6 pt-4 gap-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon as={ArrowLeftIcon} size="xl" className="text-typography-900" />
        </Pressable>
        <Heading size="xl" className="text-typography-900 flex-1" numberOfLines={1}>
          {schoolName}
        </Heading>
      </View>

      <Text size="sm" className="text-typography-400 px-6 pt-1 pb-3">
        {t("classes.subtitle", { count: classes.length })}
      </Text>

      <View className="mx-6 mb-2">
        <Input size="lg" className="bg-background-50 rounded-[10px] border-0">
          <InputSlot className="pl-3">
            <InputIcon as={SearchIcon} className="text-typography-400" />
          </InputSlot>
          <InputField
            placeholder={t("classes.searchPlaceholder")}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <InputSlot className="pr-3" onPress={() => setSearchQuery("")}>
              <InputIcon as={CloseCircleIcon} className="text-typography-400" />
            </InputSlot>
          )}
        </Input>
      </View>

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <Spinner size="large" className="text-primary-500" />
        </View>
      ) : (
        <FlatList
          data={classes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 24, paddingTop: 16, gap: 10 }}
          renderItem={({ item }) => (
            <ClassItem
              classItem={item}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          )}
          ListEmptyComponent={
            <Text className="text-center text-sm text-typography-400 mt-8">
              {t("classes.empty")}
            </Text>
          }
        />
      )}

      <Fab size="lg" onPress={handleOpenCreate} placement="bottom right">
        <FabIcon as={AddIcon} />
      </Fab>

      <ClassFormModal
        visible={modalVisible}
        classItem={editingClass}
        isLoading={isCreating || isUpdating}
        onSubmit={(data) => {
          if (editingClass) {
            handleUpdate(editingClass.id, {
              name: data.name,
              shift: data.shift as any,
              schoolYear: data.schoolYear,
            });
          } else {
            handleCreate({
              name: data.name,
              shift: data.shift as any,
              schoolYear: data.schoolYear,
            });
          }
        }}
        onClose={handleCloseModal}
      />
    </SafeAreaView>
  );
}
