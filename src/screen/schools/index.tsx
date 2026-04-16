import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/spinner";
import { Fab, FabIcon } from "@/components/ui/fab";
import { AddIcon, SearchIcon, CloseCircleIcon } from "@/components/ui/icon";
import { Input, InputField, InputSlot, InputIcon } from "@/components/ui/input";
import { useTranslation } from "react-i18next";
import { FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SchoolFormModal } from "./components/SchoolFormModal";
import { SchoolItem } from "./components/SchoolItem";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useSchools } from "./useSchools";

export function SchoolsView() {
  const { t } = useTranslation();
  const {
    schools,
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
  } = useSchools();

  return (
    <SafeAreaView className="flex-1 bg-background-0">
      <View className="flex-row items-center justify-between px-6 pt-4 pb-2">
        <Heading size="2xl" className="text-typography-900">
          {t("schools.title")}
        </Heading>
        <LanguageSwitcher />
      </View>

      <View className="mx-6 mb-2">
        <Input size="lg" className="bg-background-50 rounded-[10px] border-0">
          <InputSlot className="pl-3">
            <InputIcon as={SearchIcon} className="text-typography-400" />
          </InputSlot>
          <InputField
            placeholder={t("schools.searchPlaceholder")}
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
          data={schools}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 24, paddingTop: 16, gap: 12 }}
          renderItem={({ item }) => (
            <SchoolItem
              school={item}
              onPress={handleNavigateToDetail}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          )}
          ListEmptyComponent={
            <Text className="text-center text-sm text-typography-400 mt-8">
              {t("schools.empty")}
            </Text>
          }
        />
      )}

      <Fab size="lg" onPress={handleOpenCreate} placement="bottom right">
        <FabIcon as={AddIcon} />
      </Fab>

      <SchoolFormModal
        visible={modalVisible}
        school={editingSchool}
        isLoading={isCreating || isUpdating}
        onSubmit={(data) => {
          if (editingSchool) {
            handleUpdate(editingSchool.id, data);
          } else {
            handleCreate(data);
          }
        }}
        onClose={handleCloseModal}
      />
    </SafeAreaView>
  );
}
