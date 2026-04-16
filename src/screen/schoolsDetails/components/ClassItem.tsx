import { IClass, ShiftEnum } from "@/types/class.model";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import { Icon, EditIcon, TrashIcon } from "@/components/ui/icon";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

interface ClassItemProps {
  classItem: IClass;
  onEdit: (cls: IClass) => void;
  onDelete: (cls: IClass) => void;
}

const shiftColors: Record<ShiftEnum, string> = {
  [ShiftEnum.MORNING]: "bg-warning-500",
  [ShiftEnum.AFTERNOON]: "bg-info-500",
  [ShiftEnum.EVENING]: "bg-tertiary-500",
};

export function ClassItem({ classItem, onEdit, onDelete }: ClassItemProps) {
  const { t } = useTranslation();
  const shiftBg = shiftColors[classItem.shift] ?? "bg-primary-500";

  return (
    <View className="bg-background-50 rounded-xl p-3.5 flex-row items-center">
      <View className={`w-1 h-9 rounded-sm mr-3 ${shiftBg}`} />
      <View className="flex-1 gap-1">
        <Text className="text-[15px] font-semibold text-typography-900">
          {classItem.name}
        </Text>
        <View className="flex-row items-center gap-1.5">
          <Text size="sm" className="text-typography-400">
            {t(`classes.shifts.${classItem.shift}`)}
          </Text>
          <Text size="sm" className="text-typography-500">·</Text>
          <Text size="sm" className="text-typography-400">
            {classItem.schoolYear}
          </Text>
        </View>
      </View>

      <View className="flex-row gap-3">
        <Pressable onPress={() => onEdit(classItem)} hitSlop={8} className="p-1">
          <Icon as={EditIcon} size="md" className="text-primary-500" />
        </Pressable>
        <Pressable onPress={() => onDelete(classItem)} hitSlop={8} className="p-1">
          <Icon as={TrashIcon} size="md" className="text-error-500" />
        </Pressable>
      </View>
    </View>
  );
}
