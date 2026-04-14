# 📋 Task Manager - Complete To-Do List Web Application

A modern, fully-featured to-do list application built with HTML, CSS, and JavaScript (vanilla). No frameworks or dependencies required!

## 🎯 Features

### Core Features
✅ **Add Tasks** - Create new tasks with title and description
✅ **Form Validation** - Prevent empty submissions with error messages
✅ **localStorage Persistence** - Tasks persist across page refreshes
✅ **Delete Tasks** - Remove tasks with confirmation dialog
✅ **Mark Complete** - Toggle task completion status
✅ **Task Table Format** - View all tasks in an organized table

### Advanced Features
✅ **Multi-Page Application** - 5 separate pages with navigation
✅ **Dashboard** - Overview of task statistics and recent tasks
✅ **Priority Levels** - Set Low, Medium, or High priority for each task
✅ **Categories** - Organize tasks by category (Work, Personal, Shopping, Health, Other)
✅ **Due Dates** - Set and track task deadlines
✅ **Search & Filter** - Find tasks quickly with search and filter buttons
✅ **Smooth Animations** - Add, delete, and transition effects
✅ **Data Export/Import** - Export tasks as JSON, import from backup
✅ **Settings Page** - Customize app behavior and preferences
✅ **Dark Mode** - Toggle dark theme for eye comfort
✅ **Completion Stats** - Track completion rate and statistics
✅ **Responsive Design** - Works on desktop, tablet, and mobile devices
✅ **Error Handling** - Graceful error messages and logging
✅ **XSS Protection** - HTML escaping to prevent injection attacks

## 📁 Project Structure

```
ite/
├── index.html              # Dashboard page
├── add-task.html           # Add new task page
├── view-tasks.html         # View all tasks page
├── completed-tasks.html    # Completed tasks page
├── settings.html           # Settings and configuration page
├── styles.css              # Shared CSS stylesheet
├── app.js                  # Shared JavaScript utilities
└── README.md              # This file
```

## 📄 Page Descriptions

### 1. **index.html** - Dashboard
- Overview of task statistics (Total, Pending, Completed, Priority)
- Recent tasks preview
- Quick action buttons
- Visual stats cards

### 2. **add-task.html** - Add Task
- Form with validation
- Task title input (required, min 3 chars)
- Description textarea (optional, max 500 chars)
- Priority dropdown
- Due date picker
- Category selector
- Success/error feedback
- Character counter

### 3. **view-tasks.html** - My Tasks
- Table display of all pending tasks
- Search functionality
- Priority filter buttons
- Complete/Delete/Edit actions
- Smooth animations on task actions
- Column headers for sorting

### 4. **completed-tasks.html** - Completed Tasks
- View all completed tasks
- Completion statistics and rate
- Mark as incomplete (undo)
- Delete completed tasks
- Clear all completed in one action

### 5. **settings.html** - Settings
- Display preferences (Dark Mode, Animations)
- Notification settings
- View preferences
- Data management (Export/Import)
- Storage size information
- Reset options
- About section

## 🛠️ Technology Stack

- **HTML5** - Semantic markup and forms
- **CSS3** - Flexbox/Grid layouts, animations, gradients
- **Vanilla JavaScript** - No frameworks or libraries
- **localStorage** - Browser-based persistence
- **Responsive Design** - Mobile-first approach

## 📦 localStorage Structure

### Tasks
```json
[
  {
    "id": 1234567890,
    "title": "Task title",
    "description": "Task description",
    "priority": "high",
    "dueDate": "2024-12-31",
    "category": "work",
    "completed": false,
    "createdAt": "2024-04-13T10:30:00.000Z"
  }
]
```

### Settings
```json
{
  "darkMode": false,
  "animations": true,
  "tasksPerPage": 10,
  "taskNotifications": true,
  "dueDateReminders": true,
  "reminderTime": "09:00",
  "defaultSort": "newest",
  "showCategories": true,
  "showPriority": true
}
```

## 🎨 UI Features

### Color Scheme
- Primary: #667eea (Indigo)
- Secondary: #764ba2 (Purple)
- Success: #48bb78 (Green)
- Warning: #f6ad55 (Orange)
- Danger: #f56565 (Red)
- Info: #4299e1 (Blue)

### Components
- Navigation bar with sticky positioning
- Responsive cards and grids
- Interactive buttons with hover effects
- Form inputs with focus states
- Priority badges with color coding
- Category tags
- Status indicators
- Notification system
- Loading animations

## 🚀 Usage

### Getting Started
1. Open `index.html` in a web browser
2. Click "Add Task" or "New Task" button
3. Fill in the task form
4. Click "Create Task"
5. View tasks in "My Tasks" page
6. Mark tasks complete or delete them

### Keyboard Shortcuts
- Enter to submit forms (in add-task page)
- Click filter buttons to filter tasks

### Data Management
1. Go to Settings page
2. Use "Export Tasks" to download backup
3. Use "Import Tasks" to restore from backup
4. Click "Clear Completed" to remove done tasks
5. Use "Delete All Data" to reset everything

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (full features)
- **Tablet**: 768px - 1199px (optimized layout)
- **Mobile**: 480px - 767px (stacked layout)
- **Small Mobile**: < 480px (single column)

## ✨ Key JavaScript Functions

### localStorage Functions
```javascript
getTasks()              // Get all tasks
saveTasks(tasks)        // Save tasks to storage
getSettings()           // Get user settings
```

### Utility Functions
```javascript
showNotification(msg, type)  // Display notification
escapeHtml(text)            // Prevent XSS
formatDate(date)            // Format dates
sortTasks(tasks, sortBy)    // Sort tasks
searchTasks(tasks, keyword) // Search tasks
getTaskStats()              // Get statistics
```

### Task Functions
```javascript
addTask()               // Add new task
deleteTask(id)          // Delete task
completeTask(id)        // Mark complete
clearCompletedTasks()   // Clear all completed
validateTask(task)      // Validate task object
```

## 🛡️ Security Features

✅ **XSS Prevention** - HTML escaping for user input
✅ **Input Validation** - Form validation before storage
✅ **Error Handling** - Try-catch blocks for localStorage
✅ **Confirmation Dialogs** - Confirmation before destructive actions
✅ **Data Validation** - Type checking before processing

## 🐛 Error Handling

The application includes:
- Try-catch blocks for localStorage access
- Graceful error messages
- Console logging for debugging
- User-friendly notification system
- Validation error feedback

## 💾 localStorage Limits

- Typical browser limit: 5-10 MB
- Current app uses minimal space for tasks
- Storage size displayed in Settings
- Warning shown if quota exceeded

## 🎯 Performance Optimizations

- Lazy loading of tasks
- Event delegation for tables
- CSS animations (GPU accelerated)
- Minimal DOM manipulation
- Efficient search algorithms
- CSS Grid and Flexbox layouts

## 📋 Browser Compatibility

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
⚠️ IE 11 (limited support)

## 🔮 Future Enhancement Ideas

- Task reminders and notifications
- Recurring tasks
- Sub-tasks/checklists
- Task notes/details page
- Calendar view
- Task time tracking
- Collaborative/shared tasks
- Cloud synchronization
- Drag-and-drop reordering
- Priority/urgency matrix
- Task templates
- Labels/tags system
- Bulk operations
- Analytics dashboard
- Mobile app version

## 📝 Code Structure

### HTML Files
- Semantic HTML5 structure
- ARIA labels for accessibility
- Responsive meta tags
- Form validation attributes

### CSS File
- CSS custom properties (variables)
- Mobile-first responsive design
- CSS Grid and Flexbox
- Smooth transitions and animations
- Dark mode support

### JavaScript File
- Pure vanilla JavaScript (no frameworks)
- Modular function organization
- Comprehensive error handling
- JSDoc comments
- DRY principles
- Event delegation

## ⚙️ Configuration

### Default Settings
- Dark Mode: OFF
- Animations: ON
- Tasks Per Page: 10
- Notifications: ON
- Default Sort: Newest First

Customize these in `settings.html`

## 🎓 Learning Value

This project demonstrates:
- Modern HTML5 structure
- Advanced CSS layouts (Grid/Flexbox)
- Vanilla JavaScript best practices
- DOM manipulation
- Event handling
- localStorage API
- Form validation
- Error handling
- Responsive design
- Animation techniques
- Code organization
- UI/UX principles

## 📄 License

This project is open source and free to use for any purpose.

## 👨‍💻 Author

Built with ❤️ by a passionate developer

## 🤝 Contributing

Feel free to fork, modify, and improve this application!

---

**Happy Task Managing! 📋✨**
