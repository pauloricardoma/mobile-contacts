import { ISchool } from "@/types/school.model";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import { Icon, EditIcon, TrashIcon } from "@/components/ui/icon";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

interface SchoolItemProps {
  school: ISchool;
  onPress: (school: ISchool) => void;
  onEdit: (school: ISchool) => void;
  onDelete: (school: ISchool) => void;
}

export function SchoolItem({ school, onPress, onEdit, onDelete }: SchoolItemProps) {
  const { t } = useTranslation();

  return (
    <Pressable
      className="bg-background-50 rounded-xl p-4 flex-row items-center"
      onPress={() => onPress(school)}
    >
      <View className="flex-1 gap-1">
        <Text className="text-base font-semibold text-typography-900">
          {school.name}
        </Text>
        <Text size="sm" className="text-typography-400">
          {school.address}
        </Text>
        <Text size="xs" className="text-primary-500 font-medium mt-1">
          {t("schools.classCount", { count: school.classes?.length ?? 0 })}
        </Text>
      </View>

      <View className="flex-row gap-3">
        <Pressable onPress={() => onEdit(school)} hitSlop={8} className="p-1">
          <Icon as={EditIcon} size="md" className="text-primary-500" />
        </Pressable>
        <Pressable onPress={() => onDelete(school)} hitSlop={8} className="p-1">
          <Icon as={TrashIcon} size="md" className="text-error-500" />
        </Pressable>
      </View>
    </Pressable>
  );
}
