const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001'

// --------------------
// Upload file
// --------------------
export async function uploadFile(file: File) {
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch(`${BASE_URL}/upload/`, {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    const text = await res.text()
    console.error('UPLOAD ERROR:', text)
    throw new Error('Upload failed')
  }

  const data = await res.json()
  console.log('UPLOAD RESPONSE:', data)

  return data
}

// --------------------
// Get documents (FIXED SAFE VERSION)
// --------------------
export async function fetchDocuments() {
  const res = await fetch(`${BASE_URL}/docs/`)

  if (!res.ok) {
    const text = await res.text()
    console.error('DOCS ERROR:', text)
    throw new Error('Failed to fetch documents')
  }

  const data = await res.json()

  console.log('DOCS RAW RESPONSE:', data)

  /**
   * 🔥 SAFE NORMALIZATION
   * backend can return:
   * - array
   * - object
   * - null
   */
  const flattened = Object.entries(data || {}).flatMap(
    ([name, versions]) => {
      const safeVersions = Array.isArray(versions)
        ? versions
        : versions
        ? [versions]
        : []

      return safeVersions.map((v: any) => ({
        name,
        doc_id: v.doc_id,
        version: v.version,
        created_at: v.created_at,
        num_chunks: v.num_chunks,
      }))
    }
  )

  console.log('DOCS FLATTENED:', flattened)

  return flattened
}

// --------------------
// Query (RAG chat)
// --------------------
export async function askQuery(query: string) {
  const res = await fetch(`${BASE_URL}/query/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  })

  if (!res.ok) {
    const text = await res.text()
    console.error('QUERY ERROR:', text)
    throw new Error('Query failed')
  }

  return res.json()
}

// --------------------
// Insights
// --------------------
export async function fetchInsights() {
  const res = await fetch(`${BASE_URL}/insights/`)

  if (!res.ok) {
    const text = await res.text()
    console.error('INSIGHTS ERROR:', text)
    throw new Error('Failed to fetch insights')
  }

  return res.json()
}

// --------------------
// Subscriptions
// --------------------
export async function fetchSubscription() {
  const res = await fetch(`${BASE_URL}/subscriptions/`)

  if (!res.ok) {
    const text = await res.text()
    console.error('SUBSCRIPTION ERROR:', text)
    throw new Error('Failed to fetch subscription')
  }

  return res.json()
}