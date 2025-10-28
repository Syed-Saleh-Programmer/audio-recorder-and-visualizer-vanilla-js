## Quick orientation for AI coding agents

Repository status: This project is a collaborative Next.js web application. Users can create and join rooms/boards via invite links and collaborate live on a drawing board. Chrome's built-in AI will assist with various tasks. The app will likely use a drawing library for canvas interactions.

### Key technologies
- **Next.js (App Router)**: Framework for building the web app using the App Router for modern routing capabilities.
- **Real-time collaboration**: Likely using WebSockets or a library like Socket.IO.
- **Canvas/drawing library**: For drawing board functionality (e.g., Fabric.js, Konva, or similar).
- **Chrome AI integration**: Leveraging Chrome's built-in AI for specific tasks.

### How an agent should proceed
1. **Set up the Next.js environment**:
   - Install dependencies: `npm install` or `yarn install`.
   - Run the development server: `npm run dev` or `yarn dev`.
   - Build for production: `npm run build`.

2. **Explore real-time collaboration**:
   - Check for WebSocket or Socket.IO setup in the `app/api` directory (App Router structure).
   - Look for event handlers managing room creation, joining, and live updates.

3. **Understand the drawing board**:
   - Locate the canvas/drawing library integration (likely in `components/` or `lib/`).
   - Review how drawing events are captured and broadcast to other users.

4. **Chrome AI integration**:
   - Identify where Chrome's AI is invoked (e.g., `utils/ai.js` or `services/ai/`).
   - Document how AI tasks are triggered and their role in the app.

### Project-specific patterns to document
- **Service boundaries**: APIs for room/board management and real-time updates.
- **Data flow**: How user actions (e.g., drawing, joining a room) propagate through the app.
- **Integration points**: Chrome AI, drawing library, and real-time communication.

### Examples (fill in as implemented)
- If using Socket.IO, document event names and payloads.
- If using Fabric.js, note how objects are serialized/deserialized for collaboration.

### Update guidance for future agents
- When adding new features, update this file with 1–3 concrete examples (commands, paths, or patterns).
- Keep the file short — agents should scan it in under a minute.

### Questions for the maintainer
- Which drawing library will be used (Fabric.js, Konva, etc.)?
- Are there specific Chrome AI APIs or features to highlight?

-- end
