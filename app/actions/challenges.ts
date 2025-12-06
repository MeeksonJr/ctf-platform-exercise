"use server"

import { revalidatePath } from "next/cache"
import { getCurrentUser, isAdmin } from "@/lib/auth"
import { createChallenge, updateChallenge, deleteChallenge, submitFlag, type Challenge } from "@/lib/challenges"

export async function createChallengeAction(formData: FormData) {
  const adminCheck = await isAdmin()
  if (!adminCheck) {
    return { error: "Unauthorized" }
  }

  const user = await getCurrentUser()

  const data = {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    flag: formData.get("flag") as string,
    difficulty: formData.get("difficulty") as Challenge["difficulty"],
    points: Number.parseInt(formData.get("points") as string, 10),
    category: formData.get("category") as string,
    created_by: user?.userId,
  }

  if (!data.title || !data.description || !data.flag || !data.difficulty || !data.points || !data.category) {
    return { error: "All fields are required" }
  }

  try {
    await createChallenge(data)
    revalidatePath("/admin")
    revalidatePath("/challenges")
    return { success: true }
  } catch (error) {
    console.error("Create challenge error:", error)
    return { error: "Failed to create challenge" }
  }
}

export async function updateChallengeAction(id: string, formData: FormData) {
  const adminCheck = await isAdmin()
  if (!adminCheck) {
    return { error: "Unauthorized" }
  }

  const data = {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    flag: formData.get("flag") as string,
    difficulty: formData.get("difficulty") as Challenge["difficulty"],
    points: Number.parseInt(formData.get("points") as string, 10),
    category: formData.get("category") as string,
    is_active: formData.get("is_active") === "true",
  }

  try {
    await updateChallenge(id, data)
    revalidatePath("/admin")
    revalidatePath("/challenges")
    return { success: true }
  } catch (error) {
    console.error("Update challenge error:", error)
    return { error: "Failed to update challenge" }
  }
}

export async function deleteChallengeAction(id: string) {
  const adminCheck = await isAdmin()
  if (!adminCheck) {
    return { error: "Unauthorized" }
  }

  try {
    await deleteChallenge(id)
    revalidatePath("/admin")
    revalidatePath("/challenges")
    return { success: true }
  } catch (error) {
    console.error("Delete challenge error:", error)
    return { error: "Failed to delete challenge" }
  }
}

export async function submitFlagAction(challengeId: string, flag: string) {
  const user = await getCurrentUser()

  if (!user) {
    return { error: "You must be logged in to submit flags" }
  }

  const result = await submitFlag(user.userId, challengeId, flag)

  if (result.success) {
    revalidatePath("/challenges")
  }

  return result
}
