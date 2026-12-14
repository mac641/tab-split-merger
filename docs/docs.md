## Documentation
This extension adds a menu to the page and tab context menus. You can find it 
by performing a *right click* on a page or a tab. Actions always apply to the 
*active tab* of the focused window. Private windows are only handled if you 
allow the extension to run in them.  
At the bottom of this menu you should see a option called 
**Tab Split Merger**. Just move your mouse over it and wait for the sub menu 
to open.

### Help
This option is always visible.  
By clicking it, you will be redirected to this Documentation file.

### Settings…
This option is always visible.  
It opens the settings page, which you can also reach from *about:addons*:

* **Max window threshold**: how many new windows a split may open before it 
asks for confirmation. Whole numbers of 0 or more.  
**Default value: 2**
* **Repin tabs**: whether tabs that were pinned get pinned again after 
splitting, merging or moving.  
**Default value: true**

### Repin tabs
This option is always visible.  
A checkbox shortcut for the *Repin tabs* setting.

### Split tabs in current window
This option is only visible if there are multiple tabs in the currently 
focused window. Each tab except the first one moves into its own window. If that would open more 
windows than the *Max window threshold*, a small window asks first: click 
**Split** to continue or **Cancel** to stop.

Keyboard shortcuts

  * Default: `Alt+Shift+D`
  * macOS: `MacCtrl+Shift+D`

### Split tabs in all windows
This option is only visible if there is more than one window with multiple 
tabs. Each tab except the first one of every window moves into its own window. If that would open more 
windows than the *Max window threshold*, a small window asks first: click 
**Split** to continue or **Cancel** to stop.

Keyboard shortcuts

  * Default: `Alt+Shift+S`
  * macOS: `MacCtrl+Shift+S`

### Merge windows
This option is only visible if there are multiple firefox window instances 
open (*Private windows are ignored*).  
By clicking it, all tabs are moved to the window, which has the most currently 
opened tabs.

Keyboard shortcuts

  * Default: `Alt+Shift+M`
  * macOS: `MacCtrl+Shift+M`

### Move tabs on the left into a new window
This option is only visible if there are multiple tabs in the currently active 
window and the currently active tab is not the leftmost.
By clicking it, all tabs on the left of the currently active tab are moved 
into a new window. The currently active will be included.

Keyboard shortcuts

  * Default: `Alt+Shift+Y`
  * macOS: `MacCtrl+Shift+Y`

### Move tabs on the right into a new window
This option is only visible if there are multiple tabs in the currently active 
window and the currently active tab is not the rightmost.
By clicking it, all tabs on the right of the currently active tab are moved 
into a new window. The currently active will be excluded.

Keyboard shortcuts

  * Default: `Alt+Shift+X`
  * macOS: `MacCtrl+Shift+X`
