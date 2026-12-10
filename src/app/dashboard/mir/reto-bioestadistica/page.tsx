"use client";

import { MirAccessGate } from "@/components/dashboard/mir-access-gate";
import { MirBiostatWeekView } from "@/components/dashboard/mir-biostat-week-view";

export default function MirBiostatWeekPage() {
  return <MirAccessGate>{(userId) => <MirBiostatWeekView userId={userId} />}</MirAccessGate>;
}
