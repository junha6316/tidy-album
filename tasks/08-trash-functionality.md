# Trash Functionality

## Overview
Implement complete trash management system for deleted photos with restore and permanent deletion capabilities.

## Tasks

### 1. Trash View UI
- [ ] Create trash tab screen component
- [ ] Display deleted photos in grid layout
- [ ] Show photo count and total size in trash
- [ ] Implement empty trash state
- [ ] Add trash management action buttons

### 2. Photo Restoration
- [ ] Implement "Restore" functionality for individual photos
- [ ] Restore photos to their original groups
- [ ] Handle restoration when original group no longer exists
- [ ] Update group status after restoration
- [ ] Remove restored photos from trash

### 3. Permanent Deletion
- [ ] Implement swipe-to-delete gesture
- [ ] Move photos to iOS "Recently Deleted" folder
- [ ] Show confirmation dialog before permanent deletion
- [ ] Calculate and display deletion impact (count + size)
- [ ] Guide users to iOS Settings for final deletion

### 4. Bulk Operations
- [ ] Implement select multiple photos in trash
- [ ] Bulk restore functionality
- [ ] Bulk permanent deletion
- [ ] "Empty Trash" functionality
- [ ] Show operation progress for bulk actions

### 5. Storage Calculation
- [ ] Calculate total file size of trash items
- [ ] Display size in human-readable format (MB, GB)
- [ ] Handle file size estimation when exact size unavailable
- [ ] Update size calculations after operations

### 6. Trash Metadata Management
- [ ] Store original group associations
- [ ] Track deletion timestamps
- [ ] Maintain photo metadata in trash
- [ ] Handle trash data persistence

### 7. iOS Integration
- [ ] Implement iOS "Recently Deleted" folder access
- [ ] Guide users through iOS deletion process
- [ ] Handle iOS permission requirements
- [ ] Show appropriate system messages

### 8. Performance Optimization
- [ ] Efficient trash photo loading
- [ ] Optimize large trash handling
- [ ] Implement lazy loading for trash items
- [ ] Memory management for trash photos

## Priority: MEDIUM-HIGH
## Estimated Time: 3-4 days
## Dependencies: 04-state-management-data.md, 05-navigation-tab-structure.md

## Features
- Restore photos to original groups
- Permanent deletion to iOS "Recently Deleted"
- Size and count display
- Swipe-to-delete gesture
- Bulk operations support