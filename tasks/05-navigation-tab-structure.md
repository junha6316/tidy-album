# Navigation and Tab Structure

## Overview
Implement the main app navigation with tab bar containing Photo Groups List and Trash views.

## Tasks

### 1. Navigation Setup
- [ ] Configure React Navigation with bottom tabs
- [ ] Set up stack navigation for nested screens
- [ ] Implement proper TypeScript navigation types
- [ ] Configure navigation theme and styling

### 2. Tab Bar Implementation
- [ ] Create bottom tab navigator with two tabs:
  - Photo Groups List tab
  - Trash tab
- [ ] Design tab bar icons and labels
- [ ] Implement tab badge for trash item count
- [ ] Configure tab bar styling and appearance

### 3. Navigation Flow
- [ ] Set up navigation between:
  - Photo Groups List → Photo Group Detail
  - Trash tab → individual trash operations
- [ ] Implement proper navigation state management
- [ ] Handle deep linking if needed
- [ ] Configure navigation gestures

### 4. Tab State Management
- [ ] Preserve tab state during navigation
- [ ] Handle tab switching with proper state updates
- [ ] Implement tab refresh functionality
- [ ] Manage tab-specific loading states

### 5. Permission Integration
- [ ] Show permission request in tab view when no access
- [ ] Handle permission flow without disrupting navigation
- [ ] Display appropriate content based on permission status

### 6. Loading States
- [ ] Implement loading indicators for each tab
- [ ] Show scanning progress in appropriate tab
- [ ] Handle empty states for each tab
- [ ] Display error states when needed

## Priority: MEDIUM
## Estimated Time: 1-2 days
## Dependencies: 01-project-setup.md