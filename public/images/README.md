# Local Images

Put your images in this folder. They'll be served at:

  /images/your-file.jpg

## Usage in code

```tsx
// In Next.js <Image> component
import Image from 'next/image'

<Image src="/images/your-file.jpg" alt="My place" fill className="object-cover" />

// Or as a plain src string in data
const listing = {
  image_url: '/images/your-file.jpg'
}
```

## Rules
- Next.js serves everything in `public/` statically
- NO configuration needed for local images (unlike remote URLs)
- Supported formats: JPG, PNG, WEBP, AVIF, GIF
- Max recommended size: < 500KB per image for fast loading
- Files here are public — don't put secrets here
