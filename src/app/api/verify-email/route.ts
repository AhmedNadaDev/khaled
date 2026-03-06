import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token");
  const email = url.searchParams.get("email");

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

  if (!token || !email) {
    return NextResponse.redirect(`${baseUrl}/verify-user?error=missing-params`);
  }

  // Cari token di database
  const record = await prisma.verificationToken.findUnique({
    where: { identifier_token: { identifier: email, token } },
  });

  if (!record || record.expires < new Date()) {
    return NextResponse.redirect(`${baseUrl}/verify-user?error=invalid-token`);
  }

  // Update emailVerified user
  await prisma.user.update({
    where: { email },
    data: { emailVerified: new Date() },
  });
  // Hapus token
  await prisma.verificationToken.delete({
    where: { identifier_token: { identifier: email, token } },
  });

  // Redirect ke /payment (absolute URL)
  return NextResponse.redirect(`${baseUrl}/payment`);
} 