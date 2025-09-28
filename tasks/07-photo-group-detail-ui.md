# Photo Group Detail UI

## Overview
Implement detailed view for individual photo groups with carousel and selection functionality.

## Tasks

### 1. Photo Group Detail Screen
- [ ] Create photo group detail screen component
- [ ] Implement navigation from groups list
- [ ] Display group information (photo count, status)
- [ ] Handle navigation back to groups list
- [ ] Implement screen header with group actions

### 2. Photo Carousel Implementation
- [ ] Create horizontal scrollable photo carousel
- [ ] Implement smooth scrolling between photos
- [ ] Show full-size photo previews
- [ ] Handle photo loading and error states
- [ ] Implement zoom/pinch gestures (optional)

### 3. Photo Selection System
- [ ] Implement individual photo selection with checkboxes
- [ ] Default selection: all photos except representative photo
- [ ] Visual indication of selected/unselected photos
- [ ] Handle selection state changes
- [ ] Implement select all/deselect all functionality

### 4. Action Buttons
- [ ] "Move to Trash" button for selected photos
- [ ] "Skip All" button to mark group as completed
- [ ] Disable/enable buttons based on selection
- [ ] Implement confirmation dialogs for actions
- [ ] Update trash count badge after operations

### 5. Representative Photo Handling
- [ ] Clearly identify representative photo in UI
- [ ] Prevent representative photo from being selected by default
- [ ] Allow manual selection of representative photo if needed
- [ ] Handle representative photo changes

### 6. Group State Updates
- [ ] Handle group dissolution when only 1 photo remains
- [ ] Update group completion status
- [ ] Remove group from list when completed/dissolved
- [ ] Navigate back to list after group completion

### 7. Trash Integration
- [ ] Move selected photos to trash
- [ ] Remove photos from current group
- [ ] Update trash count in tab badge
- [ ] Maintain original group association for restoration

### 8. Performance Optimization
- [ ] Implement efficient photo loading in carousel
- [ ] Optimize memory usage for large photos
- [ ] Implement photo preloading for smooth scrolling
- [ ] Handle large groups efficiently

## Priority: HIGH
## Estimated Time: 4-5 days
## Dependencies: 06-photo-groups-list-ui.md, 04-state-management-data.md

## UI Specifications
- Carousel with full-size photo previews
- Checkable photos with visual selection indicators
- Representative photo clearly distinguished
- Action buttons: "Move to Trash", "Skip All"
- Navigation back to groups list