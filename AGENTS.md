# AGENTS.md

## Reply Rule
Explanatory content Reply in Chinese.

## File Character Encoding
Uniform use of "UTF-8".

## Avoid Unnecessary Compatibility
Do not write compatibility code unless explicitly required.

## Browser Automation

Use `agent-browser` for web automation. Run `agent-browser --help` for all commands.

Core workflow:
1. `agent-browser open <url>` - Navigate to page
2. `agent-browser snapshot -i` - Get interactive elements with refs (@e1, @e2)
3. `agent-browser click @e1` / `fill @e2 "text"` - Interact using refs
4. Re-snapshot after page changes
