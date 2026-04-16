import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Input, InputField } from "@/components/ui/input";
import { Pressable } from "@/components/ui/pressable";
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { IClass, ShiftEnum } from "@/types/class.model";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { View } from "react-native";
import { createClassSchema, ClassFormData } from "../class.schema";

interface ClassFormModalProps {
  visible: boolean;
  classItem: IClass | null;
  isLoading: boolean;
  onSubmit: (data: ClassFormData) => void;
  onClose: () => void;
}

const shifts = [
  { value: ShiftEnum.MORNING, labelKey: "classes.shifts.morning" },
  { value: ShiftEnum.AFTERNOON, labelKey: "classes.shifts.afternoon" },
  { value: ShiftEnum.EVENING, labelKey: "classes.shifts.evening" },
];

export function ClassFormModal({
  visible,
  classItem,
  isLoading,
  onSubmit,
  onClose,
}: ClassFormModalProps) {
  const { t } = useTranslation();
  const schema = createClassSchema(t);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ClassFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      shift: "morning",
      schoolYear: new Date().getFullYear(),
    },
  });

  const selectedShift = watch("shift");

  useEffect(() => {
    if (visible) {
      reset({
        name: classItem?.name ?? "",
        shift: classItem?.shift ?? "morning",
        schoolYear: classItem?.schoolYear ?? new Date().getFullYear(),
      });
    }
  }, [visible, classItem, reset]);

  return (
    <Modal isOpen={visible} onClose={onClose} size="lg">
      <ModalBackdrop />
      <ModalContent className="bg-background-50">
        <ModalHeader>
          <Heading size="lg" className="text-typography-900">
            {classItem ? t("classes.editClass") : t("classes.addClass")}
          </Heading>
        </ModalHeader>

        <ModalBody>
          <View className="gap-4">
            <View className="gap-1.5">
              <Text size="sm" className="font-medium text-typography-400">
                {t("classes.name")}
              </Text>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input isInvalid={!!errors.name}>
                    <InputField
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder={t("classes.namePlaceholder")}
                    />
                  </Input>
                )}
              />
              {errors.name && (
                <Text size="xs" className="text-error-500">
                  {errors.name.message}
                </Text>
              )}
            </View>

            <View className="gap-1.5">
              <Text size="sm" className="font-medium text-typography-400">
                {t("classes.shift")}
              </Text>
              <View className="flex-row gap-2">
                {shifts.map((s) => (
                  <Pressable
                    key={s.value}
                    className={`flex-1 py-2.5 rounded-lg items-center border ${
                      selectedShift === s.value
                        ? "bg-primary-500 border-primary-500"
                        : "bg-background-100 border-outline-300"
                    }`}
                    onPress={() => setValue("shift", s.value, { shouldValidate: true })}
                  >
                    <Text
                      size="sm"
                      className={`font-medium ${
                        selectedShift === s.value
                          ? "text-typography-0"
                          : "text-typography-400"
                      }`}
                    >
                      {t(s.labelKey)}
                    </Text>
                  </Pressable>
                ))}
              </View>
              {errors.shift && (
                <Text size="xs" className="text-error-500">
                  {errors.shift.message}
                </Text>
              )}
            </View>

            <View className="gap-1.5">
              <Text size="sm" className="font-medium text-typography-400">
                {t("classes.schoolYear")}
              </Text>
              <Controller
                control={control}
                name="schoolYear"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input isInvalid={!!errors.schoolYear}>
                    <InputField
                      value={value?.toString() ?? ""}
                      onChangeText={(text) => onChange(text ? parseInt(text, 10) : "")}
                      onBlur={onBlur}
                      placeholder="2026"
                      keyboardType="numeric"
                      maxLength={4}
                    />
                  </Input>
                )}
              />
              {errors.schoolYear && (
                <Text size="xs" className="text-error-500">
                  {errors.schoolYear.message}
                </Text>
              )}
            </View>
          </View>
        </ModalBody>

        <ModalFooter>
          <Button variant="outline" action="secondary" onPress={onClose} className="flex-1">
            <ButtonText>{t("common.cancel")}</ButtonText>
          </Button>
          <Button onPress={handleSubmit(onSubmit)} isDisabled={isLoading} className="flex-1">
            <ButtonText>
              {isLoading ? t("common.saving") : t("common.save")}
            </ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
