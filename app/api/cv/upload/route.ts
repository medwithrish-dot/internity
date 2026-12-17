import { NextResponse } from "next/server"
import { admin } from "@/lib/supabase/admin"

// Keep the existing implementation dormant until a staffed workflow is ready.
function reviewAvailable() { return false }

export async function POST(request: Request) {
  if (!reviewAvailable()) return NextResponse.json({ error: "CV review is unavailable." }, { status: 410 })
  const supabaseAdmin = admin()
  try {
    const formData = await request.formData()

    const file = formData.get("file") as File | null
    const email = formData.get("email") as string | null

    if (!file || !email) {
      return NextResponse.json(
        { error: "Missing file or email" },
        { status: 400 }
      )
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const safeFileName = file.name.replace(/\s+/g, "-")
    const filePath = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}-${safeFileName}`

    const { error: uploadError } = await supabaseAdmin.storage
      .from("cv-uploads")
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (uploadError) {
      return NextResponse.json(
        { error: uploadError.message },
        { status: 500 }
      )
    }

    const { error: insertError } = await supabaseAdmin
      .from("cv_submissions")
      .insert({
        email,
        file_path: filePath,
        file_name: file.name,
        payment_status: "pending",
      })

    if (insertError) {
      return NextResponse.json(
        { error: insertError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      filePath,
      fileName: file.name,
    })
  } catch (error) {
    console.error("CV upload error:", error)
    return NextResponse.json(
      { error: "Failed to upload CV" },
      { status: 500 }
    )
  }
}
