import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Input, InputField } from "@/components/ui/input";
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { ISchool } from "@/types/school.model";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { View } from "react-native";
import { createSchoolSchema, SchoolFormData } from "../school.schema";

interface SchoolFormModalProps {
  visible: boolean;
  school: ISchool | null;
  isLoading: boolean;
  onSubmit: (data: SchoolFormData) => void;
  onClose: () => void;
}

export function SchoolFormModal({
  visible,
  school,
  isLoading,
  onSubmit,
  onClose,
}: SchoolFormModalProps) {
  const { t } = useTranslation();
  const schema = createSchoolSchema(t);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SchoolFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      address: "",
    },
  });

  useEffect(() => {
    if (visible) {
      reset({
        name: school?.name ?? "",
        address: school?.address ?? "",
      });
    }
  }, [visible, school, reset]);

  return (
    <Modal isOpen={visible} onClose={onClose} size="lg">
      <ModalBackdrop />
      <ModalContent className="bg-background-50">
        <ModalHeader>
          <Heading size="lg" className="text-typography-900">
            {school ? t("schools.editSchool") : t("schools.addSchool")}
          </Heading>
        </ModalHeader>

        <ModalBody>
          <View className="gap-4">
            <View className="gap-1.5">
              <Text size="sm" className="font-medium text-typography-400">
                {t("schools.name")}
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
                      placeholder={t("schools.namePlaceholder")}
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
                {t("schools.address")}
              </Text>
              <Controller
                control={control}
                name="address"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input isInvalid={!!errors.address}>
                    <InputField
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder={t("schools.addressPlaceholder")}
                    />
                  </Input>
                )}
              />
              {errors.address && (
                <Text size="xs" className="text-error-500">
                  {errors.address.message}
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
