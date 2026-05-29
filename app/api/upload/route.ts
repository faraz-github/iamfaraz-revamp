import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabaseServer'
import { isAuthed } from '@/lib/auth'
import { generateFilename } from '@/lib/utils'

const ALLOWED_BUCKETS = ['project-images', 'testimonial-avatars', 'skill-icons'] as const
type AllowedBucket = typeof ALLOWED_BUCKETS[number]

const MAX_SIZE_BYTES = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']

// Ensure a bucket exists — creates it if missing
async function ensureBucketExists(bucket: AllowedBucket): Promise<boolean> {
  try {
    // Try to get bucket info — if it errors, bucket doesn't exist
    const { error: getError } = await supabaseServer.storage.getBucket(bucket)
    
    if (!getError) return true // Bucket already exists

    // Try to create it
    const { error: createError } = await supabaseServer.storage.createBucket(bucket, {
      public: true,
      fileSizeLimit: MAX_SIZE_BYTES,
      allowedMimeTypes: ALLOWED_TYPES,
    })

    if (createError) {
      console.error(`Failed to create bucket "${bucket}":`, createError.message)
      return false
    }

    if (process.env.NODE_ENV !== 'production') {
      console.log(`✓ Created storage bucket: ${bucket}`)
    }
    return true
  } catch (err) {
    console.error(`ensureBucketExists error for "${bucket}":`, err)
    return false
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: 'Unauthorised. Please log in.' }, { status: 401 })
  }

  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const bucket = formData.get('bucket') as string | null

    // ── Validate inputs ────────────────────────
    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 })
    }

    if (!bucket || !ALLOWED_BUCKETS.includes(bucket as AllowedBucket)) {
      return NextResponse.json(
        { error: `Invalid bucket. Must be one of: ${ALLOWED_BUCKETS.join(', ')}` },
        { status: 400 },
      )
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: `Invalid file type "${file.type}". Allowed: JPEG, PNG, WebP, GIF, SVG.` },
        { status: 400 },
      )
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: `File too large (${(file.size / 1024 / 1024).toFixed(1)}MB). Maximum is 5MB.` },
        { status: 400 },
      )
    }

    // ── Ensure bucket exists ───────────────────
    const bucketReady = await ensureBucketExists(bucket as AllowedBucket)
    if (!bucketReady) {
      return NextResponse.json(
        {
          error: `Storage bucket "${bucket}" is not available. Please create it manually in your Supabase dashboard under Storage → New Bucket (name: "${bucket}", Public: true).`,
        },
        { status: 500 },
      )
    }

    // ── Convert file to buffer ─────────────────
    const arrayBuffer = await file.arrayBuffer()
    const buffer = new Uint8Array(arrayBuffer)
    const filename = generateFilename(file.name)

    // ── Upload to Supabase Storage ─────────────
    const { data: uploadData, error: uploadError } = await supabaseServer.storage
      .from(bucket)
      .upload(filename, buffer, {
        contentType: file.type,
        upsert: false,
        cacheControl: '3600',
      })

    if (uploadError) {
      console.error(`Storage upload error (bucket: ${bucket}):`, uploadError)
      return NextResponse.json(
        { error: `Upload failed: ${uploadError.message}` },
        { status: 500 },
      )
    }

    // ── Get public URL ─────────────────────────
    const { data: urlData } = supabaseServer.storage
      .from(bucket)
      .getPublicUrl(uploadData.path)

    return NextResponse.json({
      success: true,
      url: urlData.publicUrl,
      path: uploadData.path,
      bucket,
    })
  } catch (error) {
    console.error('Upload route unexpected error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred during upload.' },
      { status: 500 },
    )
  }
}

// DELETE: remove a file from storage
export async function DELETE(req: NextRequest) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }

  try {
    const { path, bucket } = await req.json()

    if (!path || !bucket) {
      return NextResponse.json({ error: 'path and bucket are required' }, { status: 400 })
    }

    const { error } = await supabaseServer.storage.from(bucket).remove([path])

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}
