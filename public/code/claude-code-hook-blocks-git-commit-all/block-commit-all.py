#!/usr/bin/env python3
"""Claude Code PreToolUse hook: refuse `git commit -a`, `-am`, `--all`.

Reads the tool call as JSON on stdin. Prints a deny decision, or nothing.
It reads the text of the command; it is not a shell. It does not see
`bash -c 'git commit -am x'`, `git add -A` or `git commit .`.
"""
import json, re, shlex, sys

HEREDOC = re.compile(r"<<-?\s*['\"]?(\w+)['\"]?[^\n]*\n.*?\n\s*\1\s*(?=\n|$)", re.S)
# A line continuation is removed; an escaped character or a quoted string is
# kept as it is; a # comment is dropped.
SHELL_TEXT = re.compile(r"""(\\\n)|(\\.|'[^']*'|"(?:\\.|[^"\\])*")|(?<![^\s;&|()])#[^\n]*""", re.S)


def stages_all(cmd):
    cmd = HEREDOC.sub("", cmd)
    cmd = SHELL_TEXT.sub(lambda m: m.group(2) or "", cmd)
    lex = shlex.shlex(cmd.replace("\n", ";"), posix=True, punctuation_chars=True)
    lex.whitespace_split = True
    lex.commenters = ""
    words = []
    try:
        for w in lex:
            words.append(w)
    except ValueError:
        pass  # an unclosed quote further on: judge what was read before it
    seg = []
    for w in words + [";"]:
        if re.fullmatch(r"[;&|()]+", w):
            if "git" in seg and "commit" in seg[seg.index("git"):]:
                for opt in seg[seg.index("commit") + 1:]:
                    if opt == "--":
                        break
                    # -a alone or in a cluster such as -qam, but not after an
                    # option whose value is glued on, such as -mfoo or -uall.
                    if opt == "--all" or re.fullmatch(r"-[^-amFCctSu]*a\w*", opt):
                        return True
            seg = []
        else:
            seg.append(w)
    return False


if __name__ == "__main__":
    cmd = json.load(sys.stdin).get("tool_input", {}).get("command", "")
    if stages_all(cmd):
        print(json.dumps({"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": "git commit -a stages other sessions' edits. "
                "Run git status --short, git add <your files>, git commit -m.",
        }}))
