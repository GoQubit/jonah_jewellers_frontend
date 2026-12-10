// A user must have these before using the app (asked right after first login).
export const isProfileComplete = (user: any) =>
  Boolean(
    user?.firstName?.trim() &&
      user?.address?.city &&
      user?.address?.state &&
      user?.address?.pinCode
  )

export const GENDER_LABELS: Record<string, string> = {
  MALE: "Male",
  FEMALE: "Female",
  OTHER: "Other",
  PREFER_NOT_TO_SAY: "Prefer not to say",
}
