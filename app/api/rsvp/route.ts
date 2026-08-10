import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient, hasSupabase } from "@/lib/supabase";

const rsvpSchema = z.object({
  name: z.string().trim().min(2, "Sila masukkan nama penuh.").max(100),
  phone: z.string().trim().regex(/^[0-9+()\-\s]{8,22}$/, "Sila masukkan nombor telefon yang sah."),
  attendance: z.enum(["hadir", "tidak_hadir"]),
  pax: z.coerce.number().int().min(0).max(10),
  message: z.string().trim().max(500).optional().default(""),
}).superRefine((data, ctx) => {
  if (data.attendance === "hadir" && data.pax < 1) ctx.addIssue({ code: "custom", path: ["pax"], message: "Bilangan tetamu mestilah sekurang-kurangnya 1." });
  if (data.attendance === "tidak_hadir" && data.pax !== 0) ctx.addIssue({ code: "custom", path: ["pax"], message: "Tetapkan bilangan tetamu kepada 0 jika tidak hadir." });
});

export async function POST(request: Request) {
  if (!hasSupabase) return NextResponse.json({ error: "RSVP belum dihubungkan ke pangkalan data." }, { status: 503 });
  const parsed = rsvpSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Maklumat tidak sah." }, { status: 400 });

  const { data } = parsed;
  const client = createAdminClient();
  const { error } = await client.from("rsvps").insert({
    guest_name: data.name, phone: data.phone.replace(/[^\d+]/g, ""), attendance: data.attendance, pax: data.pax, message: data.message,
  });

  if (error?.code === "23505") return NextResponse.json({ error: "RSVP untuk nombor telefon ini telah direkodkan." }, { status: 409 });
  if (error) return NextResponse.json({ error: "Maaf, RSVP tidak dapat disimpan. Sila cuba semula." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
