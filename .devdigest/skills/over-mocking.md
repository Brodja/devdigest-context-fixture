- Mock at the boundary (adapters), run the real logic, assert the output.
- A test whose only assertion is "the mock was called" proves nothing.

Bad — the parser under test is mocked:
```ts
vi.mock('./import-parser', () => ({ pickSkillEntry: () => 'SKILL.md' }));
expect(pickSkillEntry).toHaveBeenCalled();
```
Good:
```ts
expect(pickSkillEntry([{ path: 'a/SKILL.md', uncompressedSize: 9 }])).toBe('a/SKILL.md');
```