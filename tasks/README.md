# Tidy Album - Development Tasks

This folder contains detailed task breakdowns for implementing the tidy-album MVP as specified in `specs/250925_mvp.md`.

## Task Overview

### Phase 1: Foundation (Week 1)
1. **[01-project-setup.md](./01-project-setup.md)** - Project initialization and dependencies
2. **[02-photo-permissions-management.md](./02-photo-permissions-management.md)** - Photo library access and permissions
3. **[05-navigation-tab-structure.md](./05-navigation-tab-structure.md)** - Basic navigation setup

### Phase 2: Core Functionality (Week 2-3)
4. **[03-photo-clustering-ml.md](./03-photo-clustering-ml.md)** - ML-based photo clustering
5. **[04-state-management-data.md](./04-state-management-data.md)** - State management and persistence
6. **[06-photo-groups-list-ui.md](./06-photo-groups-list-ui.md)** - Main groups list interface

### Phase 3: User Interface (Week 3-4)
7. **[07-photo-group-detail-ui.md](./07-photo-group-detail-ui.md)** - Group detail and selection
8. **[08-trash-functionality.md](./08-trash-functionality.md)** - Trash management system
9. **[09-ui-components-styling.md](./09-ui-components-styling.md)** - UI components and styling

### Phase 4: Polish (Week 4-5)
10. **[10-testing-optimization.md](./10-testing-optimization.md)** - Testing and performance optimization

## Development Flow

```
01 → 02 → 05 (Foundation)
     ↓
03 → 04 → 06 (Core Features)
     ↓
07 → 08 → 09 (UI Implementation)
     ↓
10 (Testing & Polish)
```

## Key Features Implementation Order

1. **Photo Access** - Get basic photo library access working
2. **Clustering** - Implement similarity-based photo grouping
3. **Groups UI** - Show grouped photos to users
4. **Selection & Trash** - Allow photo selection and deletion
5. **Polish** - Refine UI/UX and optimize performance

## Technical Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation
- **State**: Zustand or Redux Toolkit
- **ML**: TensorFlow.js for photo similarity
- **Storage**: AsyncStorage for app data
- **Testing**: Jest + React Native Testing Library

## Success Criteria

- ✅ Photo library access with proper permissions
- ✅ Automatic photo grouping based on similarity (90% threshold)
- ✅ Intuitive group browsing and photo selection
- ✅ Trash system with restore capability
- ✅ Smooth performance with 1000+ photos
- ✅ iOS-compliant design and interactions

## Development Notes

- Start with small photo libraries during development
- Test clustering algorithm accuracy early
- Prioritize performance for photo operations
- Follow iOS design guidelines throughout
- Implement proper error handling for photo access failures

Each task file contains detailed sub-tasks, dependencies, and estimated completion times.