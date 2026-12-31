# Compare two prompts in Claude Code

`prompt-baseline.txt` and `prompt-ste.txt` differ only in the Simplified Technical English paragraph.

Run each prompt ten times, without your own instruction files:

```bash
mkdir -p outputs
for i in $(seq 1 10); do
  for p in baseline ste; do
    claude -p --model sonnet --tools "" --setting-sources "" --strict-mcp-config \
      < "prompt-$p.txt" > "outputs/$p-$i.txt"
  done
done
python3 count.py outputs/*.txt
```

`count.py` leaves code blocks out of the word count. `DETAILS` lists the six facts a correct answer to this
topic needs, as search patterns. Change it to the facts of your own topic, and read the answers it marks as
incomplete: a pattern can miss a fact that is written in other words.
