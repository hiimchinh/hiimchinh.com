---
title: "File Permissions in Linux/Unix: How to translate them?"
description: "In this tutorial, I'll show you how I learn to translate file permissions in Linux."
pubDatetime: 2021-05-01T00:00:00+07:00
tags: ["linux"]
---

## The four numbers

If you want to use `chmod` to change the permissions of a file or directory, you just need to remember that:

- 0: no permission
- 1: execute
- 2: write
- 4: read

## Adding them up

With this you can add up the permissions you want to set. For example:

- 7 means 1 + 2 + 4 which is all the permissions
- 6 means 2 + 4 which is only write and read

And now you don't have to remember all the numbers again.

## Using them in chmod

`chmod` takes three of these numbers: the first for the owner of the file, the second for its group, the third for everyone else.

```bash
chmod 754 script.sh
```

- 7: the owner can read, write and execute
- 5 (4 + 1): the group can read and execute
- 4: everyone else can only read

`ls -l script.sh` then shows the same thing in letters, `r` for read, `w` for write and `x` for execute: `-rwxr-xr--`. The first `-` means it is a file, not a directory. After it come three places each for the owner, the group and everyone else; a `-` there means that permission is off.
