import { ConditionPage, conditionMeta } from "@/components/sections/ConditionPage";

export const metadata = conditionMeta("diabetes");
export const revalidate = 300;

export default function Page() {
  return <ConditionPage slug="diabetes" />;
}
