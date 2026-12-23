# Trims `dumpsys activity top` to the view classes under the page's ScrollView.
import re, sys
lines = open(sys.argv[1], errors='replace').read().split('\n')
start = next((i for i, l in enumerate(lines) if 'ReactScrollView{' in l), None)
if start is None: sys.exit('no ReactScrollView found')
depth = lambda l: len(l) - len(l.lstrip())
base, n = depth(lines[start]), 0
for l in lines[start:]:
    if n and depth(l) <= base: break
    m = re.match(r'\s*([\w.$]+)\{\S+ \S+ \S+ (\S+?,\S+?)-(\S+?,\S+?)[ }]', l)
    if not m and l.strip().startswith('ReactImageView{'): print('  ' * ((depth(l) - base) // 2) + 'ReactImageView'); n += 1
    if m: print('  ' * ((depth(l) - base) // 2) + m[1].split('.')[-1] + f'  {m[2]} to {m[3]}'); n += 1
print(f'{n} views')
