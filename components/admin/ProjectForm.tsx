'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Box, Button, TextField, Typography, Switch, FormControlLabel,
  Chip, CircularProgress, Divider, IconButton, Alert,
} from '@mui/material'
import { Add, Delete } from '@mui/icons-material'
import ImageUploadField from './ImageUploadField'
import Toast from '@/components/ui/Toast'
import type { Project, ProjectInput, ProjectImage } from '@/lib/types'

interface ProjectFormProps { project?: Project }

const EMPTY: ProjectInput = {
  title: '',
  description: '',
  short_description: '',
  images: [],
  image_gallery: [],
  featured: false,
  order: 0,
  tech_stack: [],
  metrics: {},
  live_link: '',
  github_link: '',
}

export default function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter()
  const isEdit = !!project

  const [form, setForm] = useState<ProjectInput>(
    project
      ? {
          title: project.title,
          description: project.description,
          short_description: project.short_description,
          images: project.images ?? [],
          image_gallery: project.image_gallery ?? [],
          featured: project.featured,
          order: project.order,
          tech_stack: project.tech_stack ?? [],
          metrics: project.metrics ?? {},
          live_link: project.live_link ?? '',
          github_link: project.github_link ?? '',
        }
      : EMPTY,
  )

  const [techInput, setTechInput] = useState('')
  const [metricKey, setMetricKey] = useState('')
  const [metricVal, setMetricVal] = useState('')
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' })

  const set = (key: keyof ProjectInput, val: unknown) =>
    setForm((f) => ({ ...f, [key]: val }))

  // ── Tech stack helpers ────────────────────────
  const addTech = () => {
    const t = techInput.trim()
    if (t && !form.tech_stack.includes(t)) {
      set('tech_stack', [...form.tech_stack, t])
      setTechInput('')
    }
  }
  const removeTech = (t: string) =>
    set('tech_stack', form.tech_stack.filter((x) => x !== t))

  // ── Metrics helpers ───────────────────────────
  const addMetric = () => {
    if (metricKey.trim() && metricVal.trim()) {
      set('metrics', { ...form.metrics, [metricKey.trim()]: metricVal.trim() })
      setMetricKey('')
      setMetricVal('')
    }
  }
  const removeMetric = (k: string) => {
    const m = { ...form.metrics }
    delete m[k]
    set('metrics', m)
  }

  // ── Image helpers ─────────────────────────────
  const addImage = (url: string) => {
    const newImage: ProjectImage = {
      url,
      alt: form.title || 'Project screenshot',
      order: form.images.length + 1,
    }
    set('images', [...form.images, newImage])
  }

  const removeImage = (index: number) =>
    set('images', form.images.filter((_, i) => i !== index))

  const updateImageAlt = (index: number, alt: string) => {
    const updated = form.images.map((img, i) =>
      i === index ? { ...img, alt } : img,
    )
    set('images', updated)
  }

  // ── Submit ────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')

    if (!form.title.trim()) { setFormError('Title is required.'); return }
    if (!form.short_description.trim()) { setFormError('Short description is required.'); return }
    if (!form.description.trim()) { setFormError('Full description is required.'); return }

    setLoading(true)

    try {
      const url = isEdit ? `/api/projects/${project!.id}` : '/api/projects'
      const method = isEdit ? 'PATCH' : 'POST'

      const payload = {
        ...form,
        live_link: form.live_link?.trim() || null,
        github_link: form.github_link?.trim() || null,
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        setFormError(data.error ?? 'Failed to save project. Please try again.')
        return
      }

      setToast({
        open: true,
        message: isEdit ? 'Project updated successfully!' : 'Project created successfully!',
        severity: 'success',
      })

      setTimeout(() => router.push('/dashboard/projects'), 1200)
    } catch {
      setFormError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {formError && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setFormError('')}>
          {formError}
        </Alert>
      )}

      {/* ── Basic info ── */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5, mb: 3 }}>
        <TextField
          fullWidth
          label="Project Title *"
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          placeholder="e.g. E-Commerce Dashboard"
        />
        <TextField
          fullWidth
          label="Display Order"
          type="number"
          value={form.order}
          onChange={(e) => set('order', Number(e.target.value))}
          helperText="Lower = shown first"
          inputProps={{ min: 0 }}
        />
        <TextField
          fullWidth
          label="Short Description *"
          value={form.short_description}
          onChange={(e) => set('short_description', e.target.value)}
          placeholder="1–2 sentences shown on project cards"
          helperText={`${form.short_description.length}/200 characters`}
          inputProps={{ maxLength: 200 }}
          sx={{ gridColumn: { md: '1 / -1' } }}
        />
        <TextField
          fullWidth
          label="Full Description *"
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          multiline
          rows={6}
          placeholder="Detailed description shown on the project page..."
          sx={{ gridColumn: { md: '1 / -1' } }}
        />
        <TextField
          fullWidth
          label="Live Site URL"
          value={form.live_link}
          onChange={(e) => set('live_link', e.target.value)}
          placeholder="https://yourproject.com"
          type="url"
        />
        <TextField
          fullWidth
          label="GitHub URL"
          value={form.github_link}
          onChange={(e) => set('github_link', e.target.value)}
          placeholder="https://github.com/username/repo"
          type="url"
        />
      </Box>

      <FormControlLabel
        control={
          <Switch
            checked={form.featured}
            onChange={(e) => set('featured', e.target.checked)}
            color="primary"
          />
        }
        label={
          <Typography sx={{ color: '#111827', fontSize: '14px' }}>
            Featured project (shown on homepage)
          </Typography>
        }
        sx={{ mb: 3 }}
      />

      <Divider sx={{ my: 3, borderColor: 'rgba(17,24,39,0.08)' }} />

      {/* ── Project Images ── */}
      <Typography sx={{ color: '#111827', fontWeight: 600, fontSize: '15px', mb: 0.5 }}>
        Project Images
      </Typography>
      <Typography sx={{ color: '#6B7280', fontSize: '13px', mb: 2 }}>
        First image is used as the thumbnail on project cards.
      </Typography>

      {/* Existing images */}
      {form.images.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2.5 }}>
          {form.images.map((img, i) => (
            <Box
              key={i}
              sx={{
                backgroundColor: '#FFF7ED',
                border: `2px solid ${i === 0 ? '#EA580C' : 'rgba(17,24,39,0.08)'}`,
                borderRadius: 0,
                overflow: 'hidden',
                width: 140,
                flexShrink: 0,
              }}
            >
              <Box
                component="img"
                src={img.url}
                alt={img.alt}
                sx={{
                  width: '100%',
                  height: 90,
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <Box sx={{ p: 0.75 }}>
                {i === 0 && (
                  <Typography
                    sx={{
                      color: '#EA580C',
                      fontSize: '10px',
                      fontWeight: 500,
                      textTransform: 'uppercase',
                      mb: 0.5,
                    }}
                  >
                    Thumbnail
                  </Typography>
                )}
                <TextField
                  size="small"
                  placeholder="Alt text"
                  value={img.alt}
                  onChange={(e) => updateImageAlt(i, e.target.value)}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-input': { fontSize: '11px', py: 0.5, px: 0.75 },
                  }}
                />
                <IconButton
                  size="small"
                  onClick={() => removeImage(i)}
                  sx={{
                    mt: 0.5,
                    color: '#DC2626',
                    width: '100%',
                    borderRadius: 0,
                    fontSize: '11px',
                    '&:hover': { backgroundColor: 'rgba(220,38,38,0.1)' },
                  }}
                >
                  <Delete sx={{ fontSize: 14 }} />
                  <Typography sx={{ ml: 0.5, fontSize: '11px' }}>Remove</Typography>
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {/* Upload new image */}
      <ImageUploadField
        label={form.images.length === 0 ? 'Upload First Image (Thumbnail)' : 'Add Another Image'}
        bucket="project-images"
        onChange={addImage}
        helperText="PNG, JPG, WebP — max 5MB. Make sure the 'project-images' bucket exists in Supabase Storage."
      />

      <Divider sx={{ my: 3, borderColor: 'rgba(17,24,39,0.08)' }} />

      {/* ── Tech Stack ── */}
      <Typography sx={{ color: '#111827', fontWeight: 600, fontSize: '15px', mb: 1.5 }}>
        Tech Stack
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, mb: 1.5, flexWrap: 'wrap' }}>
        <TextField
          size="small"
          placeholder="e.g. Next.js"
          value={techInput}
          onChange={(e) => setTechInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); addTech() }
          }}
          sx={{ flex: 1, minWidth: 160 }}
        />
        <Button variant="outlined" size="small" onClick={addTech} startIcon={<Add />}>
          Add
        </Button>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {form.tech_stack.map((t) => (
          <Chip
            key={t}
            label={t}
            size="small"
            onDelete={() => removeTech(t)}
            sx={{
              backgroundColor: 'rgba(234,88,12,0.10)',
              color: '#EA580C',
              border: '1px solid rgba(234,88,12,0.20)',
            }}
          />
        ))}
        {form.tech_stack.length === 0 && (
          <Typography sx={{ color: '#9CA3AF', fontSize: '13px', fontStyle: 'italic' }}>
            No technologies added yet
          </Typography>
        )}
      </Box>

      <Divider sx={{ my: 3, borderColor: 'rgba(17,24,39,0.08)' }} />

      {/* ── Metrics ── */}
      <Typography sx={{ color: '#111827', fontWeight: 600, fontSize: '15px', mb: 0.5 }}>
        Metrics <Typography component="span" sx={{ color: '#6B7280', fontSize: '13px', fontWeight: 400 }}>(optional)</Typography>
      </Typography>
      <Typography sx={{ color: '#6B7280', fontSize: '13px', mb: 1.5 }}>
        Key results shown on the project detail page. e.g. "Users" → "500+"
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, mb: 1.5, flexWrap: 'wrap' }}>
        <TextField
          size="small"
          placeholder="Label (e.g. Users)"
          value={metricKey}
          onChange={(e) => setMetricKey(e.target.value)}
          sx={{ flex: 1, minWidth: 140 }}
        />
        <TextField
          size="small"
          placeholder="Value (e.g. 500+)"
          value={metricVal}
          onChange={(e) => setMetricVal(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addMetric() } }}
          sx={{ flex: 1, minWidth: 140 }}
        />
        <Button variant="outlined" size="small" onClick={addMetric} startIcon={<Add />}>
          Add
        </Button>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {Object.entries(form.metrics).map(([k, v]) => (
          <Chip
            key={k}
            label={`${k}: ${v}`}
            size="small"
            onDelete={() => removeMetric(k)}
            sx={{ backgroundColor: 'rgba(17,24,39,0.08)', color: '#111827' }}
          />
        ))}
      </Box>

      <Divider sx={{ my: 3, borderColor: 'rgba(17,24,39,0.08)' }} />

      {/* ── Actions ── */}
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button
          variant="outlined"
          onClick={() => router.push('/dashboard/projects')}
          disabled={loading}
          sx={{ color: '#6B7280', borderColor: 'rgba(17,24,39,0.08)' }}
        >
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={loading} sx={{ minWidth: 140 }}>
          {loading ? (
            <CircularProgress size={18} sx={{ color: 'white' }} />
          ) : isEdit ? (
            'Save Changes'
          ) : (
            'Create Project'
          )}
        </Button>
      </Box>

      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
      />
    </Box>
  )
}
