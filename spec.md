# Aav's Heart

## Current State
A password-protected private website with pages: Home, Memories, My Hobbies, Her Hobbies. Backend handles memories (with blob images) and hobbies. Frontend uses React + Tailwind with wine red (#722F37) and cyan (#00BCD4) theming.

## Requested Changes (Diff)

### Add
- New page called "Expressing" — a blog-style page to post daily thoughts with a photo
- Backend: `ThoughtPost` type with id, title, content (the thought text), date, and image (ExternalBlob)
- Backend CRUD: createThoughtPost, getAllThoughtPosts, deleteThoughtPost
- Frontend: ExpressingPage component showing posts as blog cards (photo + title + text + date)
- Nav link "EXPRESSING" added to Layout and App.tsx

### Modify
- App.tsx: add "expressing" to the Page type and renderPage switch
- Layout.tsx: add EXPRESSING nav link
- backend main.mo: add ThoughtPost type and CRUD functions

### Remove
- Nothing removed

## Implementation Plan
1. Update backend main.mo with ThoughtPost type and CRUD
2. Run generate_motoko_code to regenerate bindings
3. Add ExpressingPage.tsx frontend component
4. Update App.tsx Page type and router
5. Update Layout.tsx nav links
