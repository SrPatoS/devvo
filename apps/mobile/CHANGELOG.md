# Changelog

All notable changes to this project will be documented in this file.

## [2.1.1] - 2026-04-13

### Added
- **Streak Reminder Service**: Backend-driven automated daily notifications at 10 PM to help users maintain their activity streaks.

### Fixed
- **Ranking Scroll Stability**: Eliminated glitchy animations and item overlapping in the Global Ranking list by optimizing `FlashList` recycling logic.

### Changed
- **Brand Identity**: Full transition to the new **Devvo** name across the Splash, Welcome, and Signup screens.
- **Project Structure**: Updated internal slug and identifiers to reflect the new brand for consistency.

## [2.1.0] - 2026-04-12

### Added
- **Gamified XP Feedback**: Introduced a premium, animated XP bar on the lesson completion screen with count-up values and neon glow effects.
- **Tactile Goal Selector**: Developed a custom `CustomSlider` component with haptic feedback for setting daily XP goals, replacing the legacy numeric input.
- **Gesture Infrastructure**: Integrated `GestureHandlerRootView` at the app root to support modern, high-performance gesture interactions.

### Fixed
- **Friend Profile Avatars**: Resolved an issue where avatars wouldn't render on other users' profiles by migrating to the `GamifiedAvatar` component.
- **Post-Practice Navigation**: Corrected a legacy link that directed users to the old unit list; it now properly navigates back to the current learning track on the Dashboard.
- **Gesture Crashes**: Fixed a critical render error by migrating to the modern `GestureDetector` API and ensuring proper root context.

### Changed
- **Compacted Header**: Optimized the status bar layout by reducing horizontal gaps and standardizing icon sizes to 18px for a more balanced aesthetic on narrow screens.
- **Profile UX**: Updated the daily goal setting to be "live," showing the selected XP value dynamically as you slide.

## [2.0.0] - 2026-04-11

### Added
- **Gamified Avatar System**: Introduced a high-fidelity identity system using "DNA Strings" (`dicebear://`) for persistent, scalable, and procedural user avatars.
- **Exhaustive Avatar Editor**: A premium, visual identity creator with access to the exhaustive official DiceBear v7 schema (34+ hairstyles, custom robot sensors, etc.).
- **Visual Option Previews**: Selection grid now displays real-time mini-previews for every individual part (hair, clothing, eyes, etc.).
- **Identity Seed Logic**: Implemented backend seed system to populate unique identities for the entire user base.

### Fixed
- **Theme Stability (The "Flicker" Fix)**: Resolved a critical UI issue where custom theme metadata was lost during profile updates. The backend now synchronizes theme data in all update responses.
- **Asset Resilience**: The avatar editor now dynamically detects and hides invalid assets from the API using an `onError` auto-clean mechanism.
- **Persistence Logic**: Fixed profile avatar not saving to the database due to missing field mapping in the update use-case.

### Changed
- **Intelligent Selection**: Integrated toggle-based logic in the editor—clicking a selected item now reverts that characteristic to the default state.
- **Cache Invalidation Strategy**: Refined React Query invalidation to be targeted (Profile, Social, Ranking) instead of global, preventing unnecessary theme assets reloads.

### Performance
- **Aggressive Disk Caching**: Optimized `GamifiedAvatar` to use `cachePolicy="disk"` ensuring instant loading of previously seen identities even offline.
- **Systematic Prefetching**: Implemented proactive background asset loading in Social and Ranking lists to eliminate scroll "pop-in" delays.
- **High-Priority Rendering**: Assigned `priority="high"` to avatar assets to ensure identity visuals are prioritized by the OS over less critical UI elements.


## [1.5.0] - 2026-04-07

### Added
- **Direct Lesson Flow**: Exercises now automatically navigate to the next lesson in the track upon completion for a seamless learning experience.
- **Quit Navigation**: Added a clear "X" button at the top of the completion screen for easier return to the track.

### Fixed
- **Hearts Core Logic**: Resolved a bug where hearts were not visually deducted on incorrect answers due to a mismatch between 3-heart placeholder and 5-heart user state.
- **Hearts Life Support**: Guaranteed a minimum of 2 hearts when starting any activity, preventing users from being stuck with an empty life bar.
- **State Synchronisation**: Improved user profile syncing in the practice screen to ensure lives and progress are always up-to-date.

### Changed
- **Intuitive Store Access**: Redesigned the Bits and Hearts header icons with high-fidelity badges (+) suggesting they are clickable to the store.
- **Dynamic Lives Display**: The life bar in exercises now dynamically supports up to 5 hearts (or the user's max) with correct fill/empty indicators.


## [1.4.0] - 2026-04-07

### Added
- **Intelligent Autocomplete**: Implemented a keyword and operator autocomplete system for fill-in-the-blank quiz questions.
  - Supports JavaScript and Python with context-aware suggestions (keywords and mathematical/logical operators).
  - Horizontal suggestion bar positioned above the keyboard for optimal accessibility.
- **Improved Success Logic**: Added a mandatory 70% accuracy threshold for lesson progression, matching backend requirements.
  - New "Quase lá!" (Almost there) screen for scores below 70%.
  - "Tentar Novamente" (Try Again) button to reset and replay the current quiz immediately.

### Fixed
- **Keyboard Overlap**: Wrapped practice content in `KeyboardAvoidingView` to ensure input fields and suggestions remain visible during large content lessons.
- **Navigation Loops**: Corrected the completion navigation flow to use `router.replace`, preventing users from accidentally navigating back into finished quizzes.
- **Home Navigation**: Standardized the back button on the Unit List screen to always return to the primary Dashboard index.

### Changed
- **Quiz UX**: Updated text inputs to disable auto-correct and auto-capitalize, providing a better experience for typing code keywords.
- **Visual Feedback**: Refined the completion screen with dynamic icons (Trophy vs. Zap) and tailored success/fail messages.


## [1.3.0] - 2026-04-02

- Redesenho completo da tela de Boas-Vindas com visual premium e animacoes fluidas.
- Adicionado sistema de entrada em cascata para elementos da interface (Reanimated).
- Corrigido erro critico de renderizacao no Dashboard ("Rendered more hooks").
- Centralizada a logica de redirecionamento de sessao no RootLayoutNav para evitar chamadas duplas no boot.
- Atualizado interceptor de API para redirecionar para /welcome em caso de sessao expirada.

## [1.2.0] - 2026-04-02

### Added
- **Skeleton Loaders**: Implemented skeleton loading states across all core screens (Dashboard, Profiles, Units, Lessons, and Practice) to replace standard spinners and improve perceived performance.
- **Daily Summary Component**: Consolidated "Impulse Calendar" and "Daily Challenge" into a single, high-fidelity premium card on the dashboard.

### Fixed
- **Navigation History Bug**: Resolved a critical issue where completing activities would cause screens to accumulate in the navigation stack. The app now uses intelligent navigation to clear the history upon completion.
- **Dashboard Clutter**: Removed redundant "Recent Achievements" and legacy historical components to focus on current learning progress.
- **Interactive Consistency**: Standardized button loading states and interactive feedback (shadows/depth) across the learning UI.

### Changed
- **Premium Aesthetics**: Updated dashboard layout with 24px border-radius, modern typography through Google Fonts, and a more cohesive color palette.
- **Loading UX**: Profile save button now uses skeleton animation instead of basic activity indicators.

## [1.1.2] - 2026-03-23

- Adicionada recuperação de senha (novo fluxo de autenticação).
- Remoção de spinners e travamentos visuais desnecessários na conclusão do quiz.
- Melhoria na codificação de caracteres em telas de feedback.
