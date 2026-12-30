---
title: "How to check that PHP is really patched for PHP2Shell when the version number does not change"
description: "A backported PHP2Shell fix keeps the old PHP version, so php -v proves nothing. Grep the binary for a string only the fix adds, then check that no running PHP process still uses the old, deleted binary."
pubDatetime: 2026-10-29T06:31:00+07:00
tags: ["php", "security"]
audience: "Sysadmins who run PHP 7.4, 8.0 or 8.1 from a distro, a backport repository or their own build, and must prove the PHP2Shell fix is in the binary that serves requests"
seoTitle: "How to check that PHP is really patched for PHP2Shell"
seoDescription: "A backported fix keeps the old PHP version, so php -v proves nothing. Grep the binary for a string only the fix adds, then check the running processes."
readerQuestions:
  - "I run PHP 7.4.33 from a backport repository. php -v still says 7.4.33. How do I know if I have the PHP2Shell fix?"
  - "Does this guide apply to me if I run PHP 7.3, PHP 5.6, or PHP on Windows?"
  - "I upgraded the package. How do I check that the PHP process serving my site is not still the old, vulnerable binary?"
  - "Do I need to restart PHP-FPM, or is systemctl reload enough to load the patched binary?"
  - "My PHP runs in Docker containers based on the official php:7.4 image. What do I do?"
  - "The check finds the fix marker. Does that mean my server is no longer vulnerable?"
readerCheck:
  date: 2026-12-31
  full: 6
  total: 6
factCheck:
  date: 2026-12-31
  claims: 17
  verified: 17
---

A backported PHP2Shell fix keeps the old PHP version, so `php -v` cannot tell you if you are safe. Grep the binary for a string only the fix adds, then check that no running PHP process still uses the old, deleted binary.

On 21 October 2026 PHP disclosed two remote code execution flaws, called PHP2Shell: [CVE-2026-109618](https://github.com/php/php-src/security/advisories/GHSA-w8hw-w9fx-j79w) and [CVE-2026-109619](https://github.com/php/php-src/security/advisories/GHSA-6wmf-4rv5-p3rp). php.net released fixes for 8.2.35, 8.3.36, 8.4.27 and 8.5.12 only. For 7.4, 8.0 and 8.1 the fix comes as a backport from your distro, and `php -v` can still say 8.1.2 after it.

I tested the steps on Ubuntu 22.04 with `php8.1-fpm`, before and after the fix.

## Does this guide apply to you?

- **PHP 7.4 to 8.5 on Linux:** yes.
- **PHP 7.3, 5.x:** not step 1. Upstream has no fix there, so a patched binary may still print `NONE`. Look for the CVE IDs in the package changelog instead, on Debian or Ubuntu: `zcat /usr/share/doc/php5.6-fpm/changelog.Debian.gz | grep -E 'CVE-2026-10961(8|9)'`. Then do steps 2 and 3.
- **PHP on Windows:** not covered, not tested.

## 1. Check the binary on disk

Save this as `check-php-binary.sh`. It looks for text that only the fix puts into PHP:

```sh
#!/bin/sh
# check-php-binary.sh FILE — prints full-fix, eol-backport or NONE
FILE=${1:?usage: check-php-binary.sh /path/to/php-fpm-or-libphp}
if grep -aqF 'memory_hard_limit_percent' "$FILE" &&
   grep -aqF 'Hard memory limit of %zu bytes exhausted' "$FILE"; then
  echo "full-fix"
elif grep -aqF 'zend_mm_safe_error_ex' "$FILE" ||
     grep -aqF 'Fatal error: %s in %s on line %d' "$FILE"; then
  echo "eol-backport"
else
  echo "NONE"
fi
```

Run it on the binary your website uses, not on the command-line `php`; they come from different packages. For PHP-FPM that is a file such as `/usr/sbin/php-fpm8.1`, for Apache `libphp*.so`.

- `full-fix`: the official fix, PHP 8.2.35 and newer.
- `eol-backport`: the [fix for 7.4](https://github.com/php/php-src/commit/712e60f9edfd03f0960fc4fc3c2c375f42b90aa2), or the matching one for 8.0 and 8.1.
- `NONE`: not patched, or a patch that differs from the official one. Upgrade the package, then run it again. If it still prints `NONE`, look for the two CVE IDs in the package changelog.

## 2. Check the processes that are running now

Upgrading replaces the file on disk. A process that started earlier keeps running the old code, and Linux marks its file as deleted. As root on the host:

```bash
ls -l /proc/[0-9]*/exe | grep php | grep deleted
```

If this prints a line such as `/proc/6947/exe -> /usr/sbin/php-fpm8.1 (deleted)`, the site still runs the vulnerable code. If it prints nothing, no PHP-FPM process runs a binary that was replaced since it started.

Apache with mod_php loads PHP as a library, which this line does not see. For that, and for PHP inside containers, run [check-php-procs.sh](/code/check-php2shell-patch-without-version-number/check-php-procs.sh) as root on the host. It prints the same three words for the code each process really loaded.

## 3. Reload PHP-FPM, restart Apache

For PHP-FPM a reload is enough: `systemctl reload php8.1-fpm` makes the master load the new binary. My test sent `SIGUSR2`, the signal that the reload sends on Ubuntu ([php-fpm(8)](https://github.com/php/php-src/blob/PHP-8.4/sapi/fpm/php-fpm.8.in)). For Apache with mod_php, run `systemctl restart apache2`; in a test, `apachectl graceful` kept the old library. Then do step 2 again.

## Docker images

The official [docker-library/php](https://github.com/docker-library/php) images for 7.4, 8.0 and 8.1 build PHP from source and are no longer maintained, so `apt upgrade` cannot fix them. Move to `php:8.2-fpm` or newer, rebuild and recreate the container.

## What this does not prove

If [check-php-procs.sh](/code/check-php2shell-patch-without-version-number/check-php-procs.sh) shows `full-fix` for every PHP process, the official fix is running. `eol-backport` means less: PHP's own commit calls the backport for 7.4 to 8.1 a "minimal mitigation". For any version, the [CVE-2026-109619 advisory](https://github.com/php/php-src/security/advisories/GHSA-6wmf-4rv5-p3rp) adds: "It might be prudent to set `session.upload_progress.enabled=0` if you don't need this feature even after applying the patch". The lasting fix is PHP 8.2 or newer.
