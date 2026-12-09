import { ConditionPage, conditionMeta } from "@/components/sections/ConditionPage";

export const metadata = conditionMeta("pcos");
export const revalidate = 300;

export default function Page() {
  return <ConditionPage slug="pcos" />;
}
