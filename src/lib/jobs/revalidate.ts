import { revalidatePath } from "next/cache";

/** Refresh the cached pages that show job listings after an admin change. */
export function revalidateBoard() {
  for (const p of ["/", "/jobs", "/countries"]) revalidatePath(p);
  revalidatePath("/countries/[slug]", "page");
}
