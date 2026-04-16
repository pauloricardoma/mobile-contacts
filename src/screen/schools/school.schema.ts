import { TFunction } from "i18next";
import * as yup from "yup";

export const createSchoolSchema = (t: TFunction) =>
  yup.object({
    name: yup.string().required(t("validation.nameRequired")),
    address: yup.string().required(t("validation.addressRequired")),
  });

export type SchoolFormData = yup.InferType<ReturnType<typeof createSchoolSchema>>;
