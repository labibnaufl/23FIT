'use server';

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { ExerciseItem } from "./exerciseItem";


export async function createWorkout(
  title: string,
  type: string,
  exercises: ExerciseItem[],
  time: number
) {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");

  const newWorkout = await prisma.workout.create({
    data: {
      title,
      type,
      time,
      user: {
        connect: {
          clerkId: user.id,
        },
      },
      exercise: {
        create: exercises,
      },
    },
  });

  return newWorkout;
}
