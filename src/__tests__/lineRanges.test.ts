import {changedLineRanges, FilePatches} from '../lineRanges'

const patches: FilePatches = new Map([
  [
    'src/cost$.ts',
    {
      previous_filename: 'old.ts',
      patch: '@@ -4,2 +4,3 @@\n context\n---old\n+++new\n+more',
      additions: 2,
      deletions: 1
    }
  ],
  ['other', {patch: '@@ -0,0 +1,2 @@\n+partial', additions: 2, deletions: 0}]
])

test('only includes matched paths and preserves names through JSON parsing', () => {
  const output = changedLineRanges(['src/cost$.ts'], patches)
  expect(output).not.toContain('$')
  expect(JSON.parse(output)).toEqual({
    truncated: false,
    files: [
      {
        path: 'src/cost$.ts',
        previousPath: 'old.ts',
        added: [[5, 6]],
        removed: [[5, 5]],
        complete: true
      }
    ]
  })
})

test('flags missing and partial file patches', () => {
  const data = JSON.parse(changedLineRanges(['other', 'binary'], patches))
  expect(data.files).toEqual([
    {path: 'other', added: [[1, 1]], removed: [], complete: false},
    {path: 'binary', added: [], removed: [], complete: false}
  ])
})

test('marks a partial preview when output is bounded', () => {
  const output = changedLineRanges(Array(1000).fill('other'), patches)
  expect(JSON.parse(output).truncated).toBe(true)
  expect(output.length).toBeLessThan(33000)
})
