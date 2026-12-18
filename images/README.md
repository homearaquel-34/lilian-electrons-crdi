# How to Add Your Real Shop, Job, and Parts Photos

1. Save your photos in this folder (`public/images/`), for example:
   - `public/images/hero-main.jpg`
   - `public/images/hero-detail.jpg`
   - `public/images/about-bench.jpg`
   - `public/images/about-injectors.jpg`
   - `public/images/service-crdi.jpg`
   - `public/images/parts/part-01.jpg`
   - `public/images/jobs/job-01.jpg`
2. Open `src/data/siteData.ts`.
3. Replace `image: null` with the path starting with `/images/`, e.g.:
   ```ts
   image: '/images/hero-main.jpg',
   ```
4. Save the file — the placeholder frame automatically switches to your real photograph.
