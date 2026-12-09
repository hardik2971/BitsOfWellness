import { ConditionPage, conditionMeta } from "@/components/sections/ConditionPage";

export const metadata = conditionMeta("gut-health");
export const revalidate = 300;

export default function Page() {
  return <ConditionPage slug="gut-health" />;
}
