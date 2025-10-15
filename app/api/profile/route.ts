import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { prisma } from "../../../lib/db";

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 }
      );
    }

    const { skills, needs, year, major, university, location, bio } = await request.json();

    // Update user profile - REMOVE CLASSES
    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        skills: JSON.stringify(skills || []),
        needs: JSON.stringify(needs || []),
        // Remove classes line
        year,
        major,
        university,
        location,
        bio
      },
    });

    return NextResponse.json(
      { message: "Profile updated successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}