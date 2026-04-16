import { TFunction } from "i18next";
import * as yup from "yup";

export const createClassSchema = (t: TFunction) =>
  yup.object({
    name: yup.string().required(t("validation.nameRequired")),
    shift: yup
      .string()
      .oneOf(["morning", "afternoon", "evening"], t("validation.shiftInvalid"))
      .required(t("validation.shiftRequired")),
    schoolYear: yup
      .number()
      .typeError(t("validation.schoolYearRequired"))
      .required(t("validation.schoolYearRequired"))
      .min(2000, t("validation.schoolYearMin"))
      .max(2100, t("validation.schoolYearMax")),
  });

export type ClassFormData = yup.InferType<ReturnType<typeof createClassSchema>>;
