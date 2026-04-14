/* ==============================
   LOCALSTORAGE FUNCTIONS
   ============================== */

/**
 * Get all tasks from localStorage
 * @returns {Array} Array of task objects
 */
function getTasks() {
    try {
        const tasks = localStorage.getItem('todoTasks');
        return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
        console.error('Error reading tasks from localStorage:', error);
        return [];
    }
}

/**
 * Save tasks to localStorage
 * @param {Array} tasks - Array of task objects to save
 */
function saveTasks(tasks) {
    try {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
        console.log('Tasks saved successfully');
    } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
        if (error.name === 'QuotaExceededError') {
            alert('Storage quota exceeded. Please delete some tasks.');
        }
    }
}

/**
 * Get all settings from localStorage
 * @returns {Object} Settings object
 */
function getSettings() {
    try {
        const settings = localStorage.getItem('taskManagerSettings');
        return settings ? JSON.parse(settings) : getDefaultSettings();
    } catch (error) {
        console.error('Error reading settings from localStorage:', error);
        return getDefaultSettings();
    }
}

/**
 * Get default settings
 * @returns {Object} Default settings object
 */
function getDefaultSettings() {
    return {
        darkMode: false,
        animations: true,
        tasksPerPage: 10,
        taskNotifications: true,
        dueDateReminders: true,
        reminderTime: '09:00',
        defaultSort: 'newest',
        showCategories: true,
        showPriority: true
    };
}

/* ==============================
   NOTIFICATION SYSTEM
   ============================== */

/**
 * Show notification message
 * @param {String} message - Message to display
 * @param {String} type - Type: success, error, info, warning
 * @param {Number} duration - Duration in milliseconds (default: 3000)
 */
function showNotification(message, type = 'info', duration = 3000) {
    try {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        // Add to DOM
        document.body.appendChild(notification);

        // Remove after duration
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, duration);
    } catch (error) {
        console.error('Error showing notification:', error);
    }
}

/* ==============================
   UTILITY FUNCTIONS
   ============================== */

/**
 * Escape HTML special characters to prevent XSS
 * @param {String} text - Text to escape
 * @returns {String} Escaped text
 */
function escapeHtml(text) {
    try {
        const textarea = document.createElement('textarea');
        textarea.textContent = text;
        return textarea.innerHTML;
    } catch (error) {
        console.error('Error escaping HTML:', error);
        return text;
    }
}

/**
 * Format date to readable string
 * @param {String} dateString - Date string to format
 * @returns {String} Formatted date
 */
function formatDate(dateString) {
    try {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    } catch (error) {
        console.error('Error formatting date:', error);
        return '';
    }
}

/**
 * Check if a date is overdue
 * @param {String} dueDate - Due date of the task
 * @returns {Boolean} True if overdue
 */
function isOverdue(dueDate) {
    try {
        if (!dueDate) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDate);
        due.setHours(0, 0, 0, 0);
        return due < today;
    } catch (error) {
        console.error('Error checking overdue:', error);
        return false;
    }
}

/**
 * Get days until due date
 * @param {String} dueDate - Due date of the task
 * @returns {Number} Days remaining
 */
function getDaysUntilDue(dueDate) {
    try {
        if (!dueDate) return Infinity;
        const today = new Date();
        const due = new Date(dueDate);
        const diff = due - today;
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    } catch (error) {
        console.error('Error calculating days until due:', error);
        return Infinity;
    }
}

/* ==============================
   TASK FILTERING & SORTING
   ============================== */

/**
 * Sort tasks by specified criteria
 * @param {Array} tasks - Array of tasks to sort
 * @param {String} sortBy - Sort criteria: newest, oldest, priority, duedate
 * @returns {Array} Sorted tasks
 */
function sortTasks(tasks, sortBy = 'newest') {
    try {
        const tasksCopy = [...tasks];
        
        switch(sortBy) {
            case 'oldest':
                return tasksCopy.sort((a, b) => 
                    new Date(a.createdAt) - new Date(b.createdAt)
                );
            case 'priority':
                const priorityOrder = { high: 1, medium: 2, low: 3 };
                return tasksCopy.sort((a, b) => 
                    priorityOrder[a.priority] - priorityOrder[b.priority]
                );
            case 'duedate':
                return tasksCopy.sort((a, b) => {
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                });
            case 'newest':
            default:
                return tasksCopy.sort((a, b) => 
                    new Date(b.createdAt) - new Date(a.createdAt)
                );
        }
    } catch (error) {
        console.error('Error sorting tasks:', error);
        return tasks;
    }
}

/**
 * Filter tasks by category
 * @param {Array} tasks - Array of tasks to filter
 * @param {String} category - Category to filter by
 * @returns {Array} Filtered tasks
 */
function filterByCategory(tasks, category) {
    if (!category) return tasks;
    return tasks.filter(task => task.category === category);
}

/**
 * Filter tasks by priority
 * @param {Array} tasks - Array of tasks to filter
 * @param {String} priority - Priority to filter by (low, medium, high)
 * @returns {Array} Filtered tasks
 */
function filterByPriority(tasks, priority) {
    if (!priority) return tasks;
    return tasks.filter(task => task.priority === priority);
}

/**
 * Search tasks by keyword
 * @param {Array} tasks - Array of tasks to search
 * @param {String} keyword - Search keyword
 * @returns {Array} Matching tasks
 */
function searchTasks(tasks, keyword) {
    if (!keyword) return tasks;
    const lowerKeyword = keyword.toLowerCase();
    return tasks.filter(task => 
        task.title.toLowerCase().includes(lowerKeyword) ||
        (task.description && task.description.toLowerCase().includes(lowerKeyword)) ||
        (task.category && task.category.toLowerCase().includes(lowerKeyword))
    );
}

/* ==============================
   STATISTICS FUNCTIONS
   ============================== */

/**
 * Get task statistics
 * @returns {Object} Statistics object
 */
function getTaskStats() {
    try {
        const tasks = getTasks();
        const stats = {
            total: tasks.length,
            completed: tasks.filter(t => t.completed).length,
            pending: tasks.filter(t => !t.completed).length,
            highPriority: tasks.filter(t => t.priority === 'high' && !t.completed).length,
            mediumPriority: tasks.filter(t => t.priority === 'medium' && !t.completed).length,
            lowPriority: tasks.filter(t => t.priority === 'low' && !t.completed).length,
            overdue: tasks.filter(t => !t.completed && isOverdue(t.dueDate)).length,
            completionRate: tasks.length === 0 ? 0 : Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)
        };
        return stats;
    } catch (error) {
        console.error('Error calculating statistics:', error);
        return {};
    }
}

/**
 * Get category statistics
 * @returns {Object} Category statistics
 */
function getCategoryStats() {
    try {
        const tasks = getTasks();
        const stats = {};
        
        tasks.forEach(task => {
            const category = task.category || 'uncategorized';
            stats[category] = (stats[category] || 0) + 1;
        });
        
        return stats;
    } catch (error) {
        console.error('Error calculating category statistics:', error);
        return {};
    }
}

/* ==============================
   DATA EXPORT/IMPORT
   ============================== */

/**
 * Export tasks as JSON
 * @returns {String} JSON string of tasks
 */
function exportTasksAsJSON() {
    try {
        const tasks = getTasks();
        return JSON.stringify(tasks, null, 2);
    } catch (error) {
        console.error('Error exporting tasks:', error);
        return '[]';
    }
}

/**
 * Import tasks from JSON
 * @param {String} jsonString - JSON string of tasks
 * @returns {Boolean} Success status
 */
function importTasksFromJSON(jsonString) {
    try {
        const importedTasks = JSON.parse(jsonString);
        if (!Array.isArray(importedTasks)) {
            throw new Error('Invalid format: Expected an array');
        }
        
        const currentTasks = getTasks();
        const mergedTasks = [...currentTasks, ...importedTasks];
        saveTasks(mergedTasks);
        return true;
    } catch (error) {
        console.error('Error importing tasks:', error);
        return false;
    }
}

/**
 * Export tasks as CSV
 * @returns {String} CSV string of tasks
 */
function exportTasksAsCSV() {
    try {
        const tasks = getTasks();
        const headers = ['Title', 'Description', 'Priority', 'Category', 'Due Date', 'Status', 'Created'];
        
        const csvContent = [
            headers.join(','),
            ...tasks.map(task => 
                [
                    `"${task.title.replace(/"/g, '""')}"`,
                    `"${(task.description || '').replace(/"/g, '""')}"`,
                    task.priority,
                    task.category || '',
                    task.dueDate || '',
                    task.completed ? 'Completed' : 'Pending',
                    new Date(task.createdAt).toLocaleDateString()
                ].join(',')
            )
        ].join('\n');
        
        return csvContent;
    } catch (error) {
        console.error('Error exporting CSV:', error);
        return '';
    }
}

/* ==============================
   VALIDATION FUNCTIONS
   ============================== */

/**
 * Validate task object
 * @param {Object} task - Task object to validate
 * @returns {Object} Validation result with isValid and errors
 */
function validateTask(task) {
    const errors = [];
    
    if (!task.title || task.title.trim().length === 0) {
        errors.push('Task title is required');
    }
    
    if (task.title && task.title.length < 3) {
        errors.push('Task title must be at least 3 characters');
    }
    
    if (task.title && task.title.length > 500) {
        errors.push('Task title cannot exceed 500 characters');
    }
    
    if (task.description && task.description.length > 2000) {
        errors.push('Description cannot exceed 2000 characters');
    }
    
    if (!['low', 'medium', 'high'].includes(task.priority)) {
        errors.push('Invalid priority level');
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

/* ==============================
   PERSISTENCE & CLEANUP
   ============================== */

/**
 * Clear completed tasks
 */
function clearCompletedTasks() {
    try {
        const tasks = getTasks();
        const activeTasks = tasks.filter(t => !t.completed);
        saveTasks(activeTasks);
        return true;
    } catch (error) {
        console.error('Error clearing completed tasks:', error);
        return false;
    }
}

/**
 * Clear all tasks
 */
function clearAllTasks() {
    try {
        saveTasks([]);
        return true;
    } catch (error) {
        console.error('Error clearing all tasks:', error);
        return false;
    }
}

/**
 * Get storage size used
 * @returns {String} Human readable storage size
 */
function getStorageSize() {
    try {
        const tasks = getTasks();
        const settings = getSettings();
        const sizeInBytes = new Blob([JSON.stringify(tasks) + JSON.stringify(settings)]).size;
        
        if (sizeInBytes < 1024) {
            return sizeInBytes + ' B';
        } else if (sizeInBytes < 1024 * 1024) {
            return (sizeInBytes / 1024).toFixed(2) + ' KB';
        } else {
            return (sizeInBytes / (1024 * 1024)).toFixed(2) + ' MB';
        }
    } catch (error) {
        console.error('Error calculating storage size:', error);
        return '0 B';
    }
}

/* ==============================
   EVENT LISTENERS & INITIALIZATION
   ============================== */

/**
 * Initialize app on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Apply saved settings
        const settings = getSettings();
        
        // Apply dark mode
        if (settings.darkMode) {
            document.body.classList.add('dark-mode');
        }
        
        // Log initialization
        console.log('Task Manager app initialized successfully');
        console.log('Total tasks:', getTasks().length);
    } catch (error) {
        console.error('Error initializing app:', error);
    }
});

/**
 * Auto-save functionality (optional enhancement)
 * Periodically check for unsaved changes
 */
setInterval(function() {
    try {
        // This could be used for auto-save features
        // Currently tasks are saved immediately on action
    } catch (error) {
        console.error('Error in auto-save interval:', error);
    }
}, 30000); // Every 30 seconds

/**
 * Warn user before leaving if there are unsaved changes
 * (Currently all changes are saved immediately)
 */
window.addEventListener('beforeunload', function(e) {
    // Optional: Warn if attempting to leave with pending actions
    // Currently not needed as all actions save immediately
});

console.log('✅ Task Manager app.js loaded successfully');
