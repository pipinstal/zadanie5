"use server";

import { createTask, deleteTask } from "@/db/queries";
import { revalidatePath } from "next/cache";

export async function addTask(formData: FormData) {
  const title = formData.get("title")?.toString();

  if (!title) return;

  await createTask(title);

  revalidatePath("/");
}

export async function removeTask(id: number) {
  await deleteTask(id);

  revalidatePath("/");
}