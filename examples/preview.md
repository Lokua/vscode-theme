# Theme preview

Open this file in the editor. Put the cursor on a token and run
**Developer: Inspect Editor Tokens and Scopes** to see its scope and the
matching theme rule. Fenced snippets exercise TextMate highlighting. To test
semantic highlighting, open the snippet in its own language file with its
language service active.

## Markdown

[Inline link](https://example.com "Optional title"), [reference link][docs],
[shortcut], and <https://example.com>. Try the rendered preview for link
colors too.

[docs]: https://example.com/docs "Reference title"
[shortcut]: https://example.com/shortcut

**Bold**, *italic*, ~~deleted~~, and `inline code`.

> A quote with [a nested link](https://example.com).

- [x] Checked task
- [ ] Open task

| Name | Value |
| --- | --- |
| Gain | `0.75` |

## TypeScript

```ts
/** Scale all values that pass the threshold. */
export function scale(values: readonly number[], gain = 0.75): number[] {
  const threshold = 0.1;
  return values.filter(value => value >= threshold).map(value => value * gain);
}
```

## TSX

```tsx
type MeterProps = { label: string; value: number; muted?: boolean };

export function Meter({ label, value, muted = false }: MeterProps) {
  return <meter aria-label={label} min={0} max={1} value={muted ? 0 : value} />;
}
```

## JavaScript

```js
// Match a clip label such as "Track 12".
const pattern = /^(?<name>\w+)\s+(?<index>\d+)$/u;
const index = pattern.exec("Track 12")?.groups?.index ?? "0";
await Promise.resolve(`Clip ${Number(index) + 1}`);
```

## Rust

```rust
/// Convert decibels to an amplitude multiplier. See [`f32::powf`].
#[must_use]
pub fn db_to_gain(db: f32) -> f32 {
    const REFERENCE_DB: f32 = 20.0;
    10.0_f32.powf(db / REFERENCE_DB)
}

let gain: Option<f32> = Some(db_to_gain(-6.0));
println!("gain: {:.2}", gain.unwrap_or_default());
```

## HTML and CSS

```html
<figure class="meter" data-channel="left">
  <meter min="0" max="1" value="0.75"></meter>
  <figcaption>Level &amp; gain</figcaption>
</figure>
```

```css
/* Dim the inactive meter. */
.meter[data-channel="left"]:hover {
  --accent: #0d7579;
  color: var(--accent);
  opacity: 0.75;
}
```

## Lua

```lua
-- Wrap one-based indexes.
local function wrap(index, count)
  return ((index - 1) % count) + 1
end

local clips = { "Kick", "Snare", "Hat" }
print(clips[wrap(4, #clips)])
```

## Python

```python
def peak(samples: list[float]) -> float:
    """Return the largest absolute sample."""
    return max((abs(sample) for sample in samples), default=0.0)

print(f"Peak: {peak([-0.5, 0.75]):.2f}")
```

## Shell

```sh
# Print known sample names.
for sample in kick snare hat; do
  printf '%s.wav\n' "$sample"
done
```

## JSONC and YAML

```jsonc
{
  // Preview settings
  "name": "Meter",
  "enabled": true,
  "thresholds": [0.1, 0.75, 1.0],
  "fallback": null
}
```

```yaml
meter:
  label: "Channel A"
  enabled: true
  range: [0, 1]
```

## WGSL and TOML

Open the [WGSL shader](preview.wgsl) and the [TOML configuration](preview.toml)
directly. VS Code's built-in Markdown grammar has no dedicated fences for
these languages.

## Diff

```diff
-const gain = 0.5;
+const gain = 0.75;
 const muted = false;
```
