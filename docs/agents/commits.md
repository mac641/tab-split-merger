# Commit suggestions

Before proposing a new commit, check whether the change is a **fixup**: something that completes, corrects or slightly adjusts what an earlier commit introduced (a follow-up fix, a typo, a small tweak to the same change).

1. **Find the eligible range.**
   - Feature branch: the commits in `git log --oneline main..HEAD`.
   - `main`: only commits that haven't been pushed yet (`git log --oneline --first-parent origin/main..HEAD`), cut at the first merge commit. Pushed commits, merge commits and anything below a merge commit can't be targets.
2. **Match.** Compare the staged diff with each commit in the range (`git show <sha>`). It's a match when the change touches the same behaviour and is small or directly related.
3. **Suggest.**
   - Match: fold it in with `git commit --fixup=<sha>`, then `GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash <sha>~1`. The sequence editor runs the rebase without opening an editor.
   - No match: suggest a new commit message.

Done when the suggestion names either the target commit (SHA + subject) or a new message, plus the reason.
