# Changelog

All notable changes to this project will be documented in this file.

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
