# Profile-based résumé generation

## User experience
- Replace the résumé placeholder with a template picker using the shared résumé collection, plus a clearly separate AI-designed option that does not reference a sample template.
- Show the saved profile details and photo that will appear in the résumé; allow optional factual work, education, or achievement notes only where the profile has no such history.
- Generate and display an editable-looking, printable résumé preview styled from the chosen template, or a clean AI-selected layout. Never invent employers, degrees, dates, or achievements.

## Technical approach
- Use an authenticated TanStack server function to read only the signed-in user’s profile and call the linked Gemini AI Studio connection from the server.
- Request structured JSON from Gemini 4 Hydrogen; validate the response before rendering. Keep the provider key and gateway credentials server-side, with no database migration or generated-resume persistence.
- Reuse the shared template sample collection and route metadata helper. Record the server-generation boundary in `AGENTS.md`.

## Verification
- Verify template selection, AI-designed selection, profile-photo rendering, response handling, and mobile layout in the preview; review current build diagnostics and commit the completed change.
