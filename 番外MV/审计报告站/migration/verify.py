"""Validate the applied local checkout plus an isolated clean-room round trip."""

import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import tomllib

from build_report import WORK, STAGE, SOURCE, OUT, PATCH, BASE, CHANGES, MODEL, CLAUDE, CODEX, PROMPT, SHA

NODE = os.environ.get('AUDIT_NODE', 'node')


def run(*args, cwd=SOURCE, expected=0):
    result = subprocess.run(args, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    assert result.returncode == expected, result.stdout.decode(errors='replace')
    return result.stdout


def snapshot(folder):
    return {str(f.relative_to(folder)): f.read_bytes() for f in folder.rglob('*') if f.is_file()}


patch = OUT / PATCH
target = snapshot(STAGE)
assert set(CHANGES) == set(target)
assert run('git', 'rev-parse', 'HEAD').decode().strip() == BASE
names = run('git', 'status', '--porcelain', '-uall', '-z').decode().split('\0')
assert {p[3:] for p in names if p} == set(target)
assert all((SOURCE / p).read_bytes() == v for p, v in target.items())
assert not run('git', 'diff', '--cached')
run('git', '-c', 'core.whitespace=cr-at-eol', 'diff', '--check')
run('git', '-c', 'core.whitespace=cr-at-eol', 'apply', '--check', '-R', patch)
with tempfile.TemporaryDirectory() as folder:
    folder = Path(folder)
    for path in set(target) - {CODEX, MODEL}:
        (folder / path).parent.mkdir(parents=True, exist_ok=True)
        (folder / path).write_bytes(run('git', 'show', BASE + ':' + path))
    original = snapshot(folder)
    args = ('git', '-c', 'core.whitespace=cr-at-eol', 'apply', '--no-index')
    run(*args, '--check', patch, cwd=folder)
    run(*args, patch, cwd=folder)
    assert snapshot(folder) == target
    run(*args, '--check', '-R', patch, cwd=folder)
    run(*args, '-R', patch, cwd=folder)
    assert snapshot(folder) == original
print('Git checks and isolated byte-for-byte round trip passed')
for path in ['tools/check_asset_hashes.mjs', '通用模板/cast/source/bake_actions.mjs', '.gitignore']:
    def body(data):
        return [line for line in data.splitlines() if not line.lstrip().startswith((b'//', b'#'))]
    assert body(original[path]) == body(target[path])
assert tomllib.loads(target[MODEL].decode()) == {'model': 'gpt-6.3-astra'}
assert target[CODEX] == target[CLAUDE]
assert '我当前的指令优先于 skill 里的指令' in target['AGENTS.md'].decode()
for entry in [CODEX, CLAUDE]:
    links = re.findall(r'\]\(([^)]+)\)', target[entry].decode())
    assert len(links) == 2 and all(((SOURCE / entry).parent / p).is_file() for p in links)
song = original[PROMPT].split(b'\r\n', 2)[2]
assert target[PROMPT].endswith(song)
assert target[PROMPT].count(b'\r\n') == target[PROMPT].count(b'\n')
assert SHA(song) == '092ebfa38242e0f4d2f6eb4a4d3b7d3ad98cf07775c85da671d60adc7d495ad9'
for script in ['tools/check_asset_hashes.mjs', '通用模板/cast/source/bake_actions.mjs', '通用模板/tests/docs.test.mjs']:
    run(NODE, '--check', script)
tests = run(NODE, '--test', 'tools/tests/mv-context.test.mjs', '通用模板/tests/docs.test.mjs')
assert b'# pass 7' in tests and b'# fail 0' in tests
print(tests.decode()[-155:])
assets = run(NODE, 'tools/check_asset_hashes.mjs', '--strict')
asset_count = len(json.loads((SOURCE / 'assets.manifest.json').read_text())['files'])
assert f'ASSET_HASH_OK {asset_count} '.encode() in assets
print(assets.decode())
drift = run(NODE, 'tools/check_readonly_paths.mjs', expected=1)
assert drift == (WORK / 'aiyun-freeze-before.log').read_bytes()
print('Freeze baseline unchanged; expected nonzero status, log digest:', SHA(drift))
evidence = dict(sha256=SHA(patch.read_bytes()), base=BASE, node=run(NODE, '--version').decode().strip(),
                testsPassed=7, assetsVerified=asset_count, freezeLog=SHA(drift), audioAndLyrics=SHA(song),
                lyrics=hashlib.sha256(song.split(b'\r\n', 1)[1]).hexdigest(), roundTrip=True)
(WORK / 'aiyun-verified.json').write_text(json.dumps(evidence))
