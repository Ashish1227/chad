import { NextRequest, NextResponse } from 'next/server'

/**
 * File Upload API Route
 *
 * Handles file uploads to Supabase Storage.
 * In production, this creates a presigned URL for direct client-to-Supabase upload
 * to bypass Vercel's 4.5MB body size limit.
 */

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // TODO: When Supabase is configured, upload to Supabase Storage
    // const supabase = createServerSupabase()
    // const { data, error } = await supabase.storage
    //   .from('documents')
    //   .upload(`${userId}/${file.name}`, file)

    // For now, return file metadata
    return NextResponse.json({
      success: true,
      file: {
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: new Date().toISOString(),
      },
      message: 'File received. Connect Supabase to enable persistent storage.',
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
}
