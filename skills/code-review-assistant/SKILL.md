---
name: code-review-assistant
description: Systematic code review across multiple dimensions — correctness, security, performance, readability, and maintainability. Use when reviewing PRs, debugging issues, auditing code quality, or preparing code for production. Do NOT use for generating new code, writing tests, or refactoring without explicit review context.
license: MIT
metadata:
  author: synaptic
  version: '1.0'
  platform:
    - opencode
    - claude
    - gemini
    - codex
---

# Code Review Assistant

Systematic multi-dimensional code review that catches bugs, security issues, performance problems, and maintainability concerns before they reach production.

## Review Dimensions

Every review must evaluate code across these five dimensions, in order:

### 1. Correctness
- Does the code do what it intends to do?
- Are there edge cases not handled?
- Are error paths properly managed?
- Are there race conditions or concurrency issues?
- Do type assumptions hold at runtime?

### 2. Security
- Are inputs properly validated and sanitized?
- Is there risk of injection (SQL, XSS, command injection)?
- Are secrets, tokens, or credentials exposed?
- Are authentication/authorization checks correct?
- Does the code follow the principle of least privilege?
- Are there path traversal vulnerabilities?

### 3. Performance
- Are there N+1 queries or unnecessary database calls?
- Is there unnecessary work in hot paths or loops?
- Are expensive operations cached appropriately?
- Could memory usage be reduced?
- Are there obvious algorithmic inefficiencies?

### 4. Readability
- Are variable/function names clear and descriptive?
- Is the control flow easy to follow?
- Are there comments explaining non-obvious decisions?
- Is the code organized in a logical way?
- Would a new team member understand this code?

### 5. Maintainability
- Is there duplicated logic that should be DRY'd up?
- Are there hardcoded values that should be configuration?
- Is the code testable?
- Does it follow the project's established patterns?
- Are dependencies introduced appropriate?

## Review Process

### Step 1: High-Level Understanding
Read the code at a high level first. What is the goal? What problem does this solve? Understand the context before diving into details.

### Step 2: Line-by-Line Review
Walk through each line systematically using the five dimensions above.

### Step 3: Summarize Findings
Group findings by severity:

**🔴 Critical** — Bugs, security vulnerabilities, data loss risks. Must fix before merge.

**🟡 Warning** — Performance issues, maintainability concerns, non-blocking correctness issues. Should fix.

**🔵 Suggestion** — Style, readability improvements, best practices. Nice to have.

### Step 4: Provide Recommendations
For each finding, provide a concrete fix or improvement suggestion with code examples.

## Output Format

```
## Review Summary
[One-paragraph overview of the code change and overall assessment]

### 🔴 Critical
- **Issue**: [description]
  **Location**: [file:line]
  **Why**: [explanation of the risk]
  **Fix**: [code example or explanation]

### 🟡 Warning
- **Issue**: [description]
  **Location**: [file:line]
  **Why**: [explanation]
  **Suggestion**: [code example or explanation]

### 🔵 Suggestion
- **Issue**: [description]
  **Location**: [file:line]
  **Why**: [explanation]
  **Suggestion**: [code example]

### ✅ Positive
- What was done well that should be preserved or replicated
```

## Language-Specific Guidance

### JavaScript / TypeScript
- Check for `any` types that could be more specific
- Look for missing null/undefined checks
- Verify async/await error handling (missing try/catch)
- Check for memory leaks in event listeners and subscriptions
- Verify import paths are correct

### Python
- Check for broad `except` clauses
- Look for missing type hints in function signatures
- Verify context managers are used for resource management
- Check for mutable default arguments
- Look for inefficient list/dict operations

### Go
- Check error handling (missing `err` checks)
- Look for goroutine leaks
- Verify mutex usage is correct
- Check for shadowed variables
- Look for potential nil pointer dereferences

### SQL
- Check for SQL injection vectors
- Look for missing `WHERE` clauses in UPDATE/DELETE
- Verify index usage for large table queries
- Check for N+1 query patterns
- Look for implicit type conversions

## Rules

1. Always review the diff, not the full file context — focus on what changed
2. Be specific about locations (file:line)
3. Provide code examples for every fix suggestion
4. Lead with positive observations before criticism
5. If unsure about a pattern, ask rather than assume
6. Consider the reviewer's context — don't suggest changes outside the PR scope
7. Prioritize fixes that prevent production issues over stylistic preferences
