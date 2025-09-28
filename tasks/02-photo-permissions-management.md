# Photo Permissions and Management

## Overview
Implement photo library access, permissions handling, and basic photo management functionality.

## Tasks

### 1. Photo Library Permissions
- [ ] Implement photo library permission request flow
- [ ] Create permission status checking utility
- [ ] Handle permission denied scenarios with user-friendly messages
- [ ] Show permission request button when no access is granted
- [ ] Test permission flow on iOS device

### 2. Photo Library Access
- [ ] Implement photo scanning service using `expo-media-library`
- [ ] Create photo metadata extraction (dimensions, file size, creation date)
- [ ] Implement incremental photo loading for performance
- [ ] Handle large photo libraries efficiently
- [ ] Create photo caching strategy

### 3. Photo Model and Types
- [ ] Define TypeScript interfaces for:
  - `Photo` - individual photo data
  - `PhotoGroup` - grouped photos data
  - `TrashItem` - deleted photos data
- [ ] Create photo ID management system
- [ ] Implement photo URI handling for different sources

### 4. Background Processing
- [ ] Implement app state detection (foreground/background)
- [ ] Handle scan interruption when app goes to background
- [ ] Show user notification about scan interruption
- [ ] Implement scan resumption when app returns to foreground

### 5. Progress Tracking
- [ ] Create progress bar component for photo scanning
- [ ] Implement real-time progress updates during scanning
- [ ] Show scanning status in UI
- [ ] Handle scan completion states

### 6. Photo File Operations
- [ ] Implement photo file size calculation
- [ ] Create photo file access utilities
- [ ] Handle photo loading and caching
- [ ] Implement photo deletion to iOS "Recently Deleted"

## Priority: HIGH
## Estimated Time: 3-4 days
## Dependencies: 01-project-setup.md