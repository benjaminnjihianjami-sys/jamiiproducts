"use server";

import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

export async function buyCourseAction(courseId: string) {
  const { userId } = await auth();
  if (!userId) {
    redirect(`/login?redirect_url=${encodeURIComponent(`/checkout/course/${courseId}`)}`);
  }
  redirect(`/checkout/course/${courseId}`);
}
